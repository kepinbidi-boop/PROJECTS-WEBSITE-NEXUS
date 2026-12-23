import assert from "node:assert/strict";
import { chromium } from "playwright";
import { randomBytes } from "node:crypto";
import { mkdir } from "node:fs/promises";

const baseUrl = (process.env.WATCH_TOGETHER_BASE_URL || "https://watch-together-api.nexus-tav-online.workers.dev").replace(/\/+$/, "");
const nonce = randomBytes(4).toString("hex");
const password = "E2E-WatchTogether-2026!";
const accounts = [];
let roomId = null;
let hostToken = null;
let guestToken = null;
let browser = null;
let hostPage = null;
let guestPage = null;
let hostContext = null;
let guestContext = null;
const browserContexts = [];
const browserPages = [];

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
  browserContexts.push(context);
  await context.addInitScript(token => sessionStorage.setItem("wt_token", token), account.token);
  const page = await context.newPage();
  browserPages.push(page);
  page.on("pageerror", error => console.error("BROWSER_PAGE_ERROR", error.message));
  page.on("console", message => {
    if (message.type() === "error") console.log("BROWSER_CONSOLE_ERROR", message.text());
  });
  page.on("requestfailed", request => {
    if (/youtube\.com|ytimg\.com/i.test(request.url())) console.log("YOUTUBE_REQUEST_FAILED", request.url(), request.failure()?.errorText);
  });
  page.on("response", response => {
    if (/youtube\.com|ytimg\.com/i.test(response.url()) && response.status() >= 400) console.log("YOUTUBE_HTTP_ERROR", response.status(), response.url());
  });
  await page.goto(`${baseUrl}/?room=${roomId}`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.locator("#syncStatus").waitFor({ state: "visible", timeout: 30000 });
  await page.waitForFunction(() => typeof YT !== "undefined" && !!YT.Player, null, { timeout: 40000 });
  await page.waitForFunction(() => {
    const target = document.getElementById("yt-player");
    return !!target && (target.tagName === "IFRAME" || !!target.querySelector("iframe"));
  }, null, { timeout: 30000 });
  await page.waitForFunction(() => {
    const status = document.querySelector("#syncStatus")?.textContent || "";
    return status.includes("Pemutar siap") || status.includes("Mengikuti host") || status.includes("Embed tidak tersedia") || status.includes("API YouTube gagal");
  }, null, { timeout: 20000 });
  const playerStatus = (await page.locator("#syncStatus").textContent())?.trim() || "";
  assert.match(playerStatus, /Pemutar siap|Mengikuti host/, `YouTube player did not become ready: ${playerStatus}`);
  return { context, page };
}

async function waitForState(page, expected, label, timeout = 25000) {
  await page.waitForFunction(state => {
    try { return !!S.player && S.player.getPlayerState() === state; }
    catch { return false; }
  }, expected, { timeout });
  const position = await page.evaluate(() => S.player.getCurrentTime());
  console.log(`PASS  ${label} (position ${Number(position).toFixed(1)}s)`);
}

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
  console.log("YOUTUBE_E2E_RESULT PASS");
} catch (error) {
  console.error("YOUTUBE_E2E_RESULT FAIL", error);
  await mkdir("test-results", { recursive: true }).catch(() => {});
  for (let i = 0; i < browserPages.length; i++) {
    await browserPages[i].screenshot({ path: `test-results/browser-${i + 1}-failure.png`, fullPage: true }).catch(() => {});
    const diagnostics = await browserPages[i].evaluate(() => ({
      status: document.querySelector("#syncStatus")?.textContent || null,
      ytType: typeof YT,
      hasPlayerApi: !!window.YT?.Player,
      playerElement: document.getElementById("yt-player")?.tagName || null,
      playerIframeCount: document.querySelectorAll("#yt-player iframe, iframe#yt-player").length,
      hasScript: !!document.querySelector("[data-yt-api]"),
      scriptSrc: document.querySelector("[data-yt-api]")?.src || null
    })).catch(error => ({ evaluateError: error.message }));
    console.error("BROWSER_DIAGNOSTICS", JSON.stringify(diagnostics));
  }
  process.exitCode = 1;
} finally {
  await Promise.allSettled(browserContexts.map(context => context.close()));
  if (roomId && hostToken) {
    await api(`/api/rooms/${roomId}/close`, { method: "POST", token: hostToken }).catch(() => {});
  }
  if (hostToken) await api("/api/auth/logout", { method: "POST", token: hostToken }).catch(() => {});
  if (guestToken) await api("/api/auth/logout", { method: "POST", token: guestToken }).catch(() => {});
  await browser?.close();
  console.log(`E2E_CLEANUP_META ${JSON.stringify({ roomId, userIds: accounts.map(x => x.id), emails: accounts.map(x => x.email) })}`);
}
