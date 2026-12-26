import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "apps/web/index.html"), "utf8");
const style = [...html.matchAll(/<style\\b[^>]*>([\\s\\S]*?)<\\/style>/gi)].map(match => match[1]).join("\\n");
function section(start, end) {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from + start.length);
  assert.notEqual(from, -1, `Missing source section: ${start}`);
  assert.notEqual(to, -1, `Missing end marker: ${end}`);
  return html.slice(from, to);
}

test("room entry pushes an internal history state so Android Back returns to the app", () => {
  assert.match(html, /function setAppHistory\(/);
  assert.match(html, /history\.pushState\(/);
  assert.match(html, /window\.addEventListener\(["']popstate["']/);
  assert.match(html, /async function handleAppPopState\(/);
  assert.match(section("function renderRoom(r)", "function player(videoId)"), /history\.back\(\)/);
});

test("back navigation leaves the room but keeps the authenticated session", () => {
  const handler = section("async function handleAppPopState(", "function createRoomDialog()");
  assert.match(handler, /leaveRoom/);
  assert.match(handler, /render\(\)/);
  assert.doesNotMatch(handler, /sessionStorage\.removeItem\(["']wt_token/);
  assert.doesNotMatch(handler, /S\.token\s*=\s*["']/);
});

test("a transient boot or heartbeat failure does not turn a valid session into a login screen", () => {
  const boot = section("async function boot()", "async function friends()");
  assert.doesNotMatch(boot, /await presenceHeartbeat\(\)/);
  assert.match(boot, /if\(!S\.token\)/);
  assert.match(boot, /showSessionRecovery/);
  assert.match(boot, /catch\(error\)/);
});

test("mobile viewport uses device width, safe areas and dynamic viewport height", () => {
  assert.match(html, /name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover(?:,interactive-widget=resizes-content)?"/);
  assert.match(style, /html,body\{[^}]*overflow-x:clip/);
  assert.match(style, /min-height:100dvh/);
  assert.match(style, /\.layout\{[^}]*min-width:0/);
  assert.match(style, /\.main\{[^}]*min-width:0/);
});

test("small-screen navigation and room controls wrap rather than force page zoom", () => {
  assert.ok(style.includes("@media(max-width:800px)") && style.includes(".topbar{width:100%;max-width:100%;flex-wrap:wrap;gap:10px}"));
  assert.match(style, /@media\(max-width:560px\)[\s\S]*?\.room-head>div:last-child\{width:100%;flex-wrap:wrap\}/);
  assert.match(style, /\.watch-grid\{display:grid;grid-template-columns:minmax\(0,1fr\)/);
  assert.match(style, /\.player-frame\{width:100%;aspect-ratio:16\/9/);
});
