import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "apps/web/index.html"), "utf8");

function section(start, end) {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from + start.length);
  assert.notEqual(from, -1, `Missing source section: ${start}`);
  assert.notEqual(to, -1, `Missing end marker: ${end}`);
  return html.slice(from, to);
}

test("DM page renders contact search, selected conversation header and accessible message composer", () => {
  const page = section("function messages()", "function stopDm()");
  assert.match(page, /id="dmFilter"/);
  assert.match(page, /id="dmFriends"/);
  assert.match(page, /id="dmHeader"/);
  assert.match(page, /id="dmStream" role="log" aria-live="polite"/);
  assert.match(page, /id="dmInput"/);
  assert.match(page, /id="dmSend"/);
});

test("DM messages use incoming/outgoing WhatsApp-style bubbles with timestamps and day labels", () => {
  const load = section("async function dmLoad()", "async function dmSend(");
  assert.match(load, /class="dm-day"/);
  assert.match(load, /class="dm-bubble /);
  assert.match(load, /mine\?"mine":""/);
  assert.match(load, /dm-bubble-meta/);
  assert.match(load, /toLocaleTimeString/);
});

test("DM polling preserves scroll position when the reader is above the latest message", () => {
  const load = section("async function dmLoad()", "async function dmSend(");
  assert.match(load, /nearBottom/);
  assert.match(load, /if\(nearBottom\)stream\.scrollTop=stream\.scrollHeight/);
  assert.match(load, /setInterval\(dmLoad,3500\)/);
});

test("DM send retains the draft on failure and prevents duplicate submissions", () => {
  const send = section("async function dmSend(", "function createRoomDialog(");
  assert.match(send, /if\(!body\|\|!peerId\|\|send\.disabled\)return/);
  assert.match(send, /input\.value=""/);
  assert.match(send, /finally/);
  assert.match(send, /send\.disabled=false/);
});

test("DM layout has mobile-friendly stacked contacts and conversation panes", () => {
  assert.match(html, /\.dm-shell\{display:grid;grid-template-columns:290px minmax\(0,1fr\)/);
  assert.match(html, /@media\(max-width:800px\)\{[\s\S]*?\.dm-shell\{grid-template-columns:minmax\(0,1fr\)/);
  assert.match(html, /\.dm-friend-list\{display:flex;gap:7px;overflow-x:auto/);
  assert.match(html, /\.dm-window\{min-height:62vh\}/);
});

test("mobile DM uses separate list and conversation screens with an explicit back control", () => {
  const render = section("function messages()", "function stopDm()");
  assert.match(render, /dm-shell[^']*is-chat-open/);
  assert.match(render, /id="dmBack"/);
  assert.match(render, /messages\(\)/);
  assert.match(render, /S\.peer=null/);
  assert.match(html, /\.dm-shell:not\(\.is-chat-open\) \.dm-window\{display:none\}/);
  assert.match(html, /\.dm-shell\.is-chat-open \.dm-sidebar\{display:none\}/);
  assert.match(html, /\.dm-friend-list\{display:flex;flex-direction:column/);
});

test("desktop DM preserves the two-pane contacts and messages layout", () => {
  assert.match(html, /\.dm-shell\{display:grid;grid-template-columns:290px minmax\(0,1fr\)/);
  assert.match(html, /@media\(min-width:801px\)[\s\S]*?\.dm-shell \.dm-sidebar/);
});
