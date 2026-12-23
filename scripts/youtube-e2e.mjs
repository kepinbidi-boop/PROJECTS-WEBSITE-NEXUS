import assert from "node:assert/strict";
import { chromium } from "playwright";
import { randomBytes } from "node:crypto";

const baseUrl = (process.env.WATCH_TOGETHER_BASE_URL || "https://watch-together-api.nexus-tav-online.workers.dev").replace(/\/+$/, "");
const nonce = randomBytes(4).toString("hex");
const password = "E2E-WatchTogether-2026!";
const accounts = [];
let roomId = null;
let hostToken = null;
let guestToken = null;
let browser = null;

async function api(path, { method = "GET", token, body } = {}) {
  const headers = { "content-type": "application/json" };
  if (token) headers.authorization = `Bearer ${token}`;
  const response = await fetch(baseUrl + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(20000)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${method} ${path}: HTTP ${response.status} ${data.error || response.statusText}`);
  return data;
}

async function register(role) {
  const email = `wt-e2e-${role}-${nonce}@example.invalid`;
  const username = `wt${role}${nonce}`;
  const data = await api("/api/auth/register", {
    method: "POST",
    body: { email, password, username, displayName: `WT E2E ${role}` }
  });
  const account = { id: data.user.user_id, email, username, token: data.token };
  accounts.push(account);
  return account;
}

async function openRoom(account) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(token => sessionStorage.setItem("wt_token", token), account.token);
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto(`${baseUrl}/?room=${roomId}`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.locator("#syncStatus").waitFor({ state: "visible", timeout: 30000 });
  await page.waitForFunction(() => typeof YT !== "undefined" && !!YT.Player, null, { timeout: 40000 });
  await page.waitForFunction(() => document.querySelector("#yt-player iframe"), null, { timeout: 40000 });
  await page.waitForFunction(() => {
    const status = document.querySelector("#syncStatus")?.textContent || "";
    return status.includes("Pemutar siap") || status.includes("Embed tidak tersedia") || status.includes("API YouTube gagal");
  }, null, { timeout: 20000 });
  const playerStatus = (await page.locator("#syncStatus").textContent())?.trim() || "";
  assert.match(playerStatus, /Pemutar siap/, `YouTube player did not become ready: ${playerStatus}`);
  assert.equal(pageErrors.length, 0, `Browser page errors: ${pageErrors.join("; ")}`);
  return { context, page, pageErrors };
}

async function waitForState(page, expected, label, timeout = 25000) {
  await page.waitForFunction(state => {
    try { return !!S.player && S.player.getPlayerState() === state; }
    catch { return false; }
  }, expected, { timeout });
  const position = await page.evaluate(() => S.player.getCurrentTime());
  console.log(`PASS  ${label} (position ${Number(position).toFixed(1)}s)`);
}

let hostPage, guestPage, hostContext, guestContext;
try {
  const host = await register("host");
  hostToken = host.token;
  const guest = await register("guest");
  guestToken = guest.token;

  const created = await api("/api/rooms", {
    method: "POST",
    token: hostToken,
    body: {
      title: `YouTube E2E ${nonce}`,
      videoUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
      visibility: "public"
    }
  });
  roomId = created.room.id;
  console.log(`E2E_CLEANUP_META ${JSON.stringify({ roomId, userIds: accounts.map(x => x.id), emails: accounts.map(x => x.email) })}`);

  browser = await chromium.launch({
    headless: true,
    args: ["--autoplay-policy=no-user-gesture-required", "--no-sandbox"]
  });
  const hostBrowser = await openRoom(host);
  hostContext = hostBrowser.context;
  hostPage = hostBrowser.page;
  const guestBrowser = await openRoom(guest);
  guestContext = guestBrowser.context;
  guestPage = guestBrowser.page;

  await hostPage.evaluate(() => {
    if (!S.player) throw new Error("Host player was not created");
    S.player.mute();
    S.player.playVideo();
  });
  await waitForState(hostPage, 1, "host YouTube playback starts");

  await waitForState(guestPage, 1, "guest follows host playback");
  await hostPage.waitForTimeout(5000);
  const positions = await Promise.all([
    hostPage.evaluate(() => S.player.getCurrentTime()),
    guestPage.evaluate(() => S.player.getCurrentTime())
  ]);
  const drift = Math.abs(positions[0] - positions[1]);
  assert.ok(drift <= 4, `Playback drift is too high: ${drift.toFixed(2)} seconds`);
  console.log(`PASS  host/guest playback drift <= 4s (actual ${drift.toFixed(2)}s)`);

  await hostPage.evaluate(() => S.player.pauseVideo());
  await waitForState(hostPage, 2, "host pause event is applied");
  await waitForState(guestPage, 2, "guest receives host pause event");
  console.log("PASS  two browser contexts completed YouTube play/pause synchronization");

  await api(`/api/rooms/${roomId}/close`, { method: "POST", token: hostToken }).catch(() => {});
  console.log("YOUTUBE_E2E_RESULT PASS");
} catch (error) {
  console.error("YOUTUBE_E2E_RESULT FAIL", error);
  process.exitCode = 1;
} finally {
  await Promise.allSettled([hostContext?.close(), guestContext?.close()]);
  if (roomId && hostToken) {
    await api(`/api/rooms/${roomId}/close`, { method: "POST", token: hostToken }).catch(() => {});
  }
  if (hostToken) await api("/api/auth/logout", { method: "POST", token: hostToken }).catch(() => {});
  if (guestToken) await api("/api/auth/logout", { method: "POST", token: guestToken }).catch(() => {});
  await browser?.close();
  console.log(`E2E_CLEANUP_META ${JSON.stringify({ roomId, userIds: accounts.map(x => x.id), emails: accounts.map(x => x.email) })}`);
}
