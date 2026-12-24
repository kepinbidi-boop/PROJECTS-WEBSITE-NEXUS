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

test("DM keeps a desktop split view and switches to a full contact list on mobile", () => {
  assert.match(html, /\.dm-shell\{display:grid;grid-template-columns:290px minmax\(0,1fr\)/);
  assert.match(html, /@media\(max-width:800px\)\{[\s\S]*?\.dm-shell\{display:flex;flex:1;flex-direction:column/);
  assert.match(html, /\.dm-shell:not\(\.is-chat-open\) \.dm-window\{display:none\}/);
  assert.match(html, /\.dm-shell\.is-chat-open \.dm-sidebar\{display:none\}/);
  assert.match(html, /\.dm-friend-list\{display:flex;flex:1;flex-direction:column/);
});

test("mobile DM uses separate list and conversation screens with an explicit back control", () => {
  const render = section("function messages()", "function stopDm()");
  const load = section("async function dmLoad()", "async function dmSend(");
  assert.match(render, /selected\?"is-chat-open":""/);
  assert.match(load, /id="dmBack"/);
  assert.match(load, /S\.peer=null/);
  assert.match(load, /stopDm\(\)/);
  assert.match(html, /\.dm-shell:not\(\.is-chat-open\) \.dm-window\{display:none\}/);
  assert.match(html, /\.dm-shell\.is-chat-open \.dm-sidebar\{display:none\}/);
  assert.match(html, /\.dm-friend-list\{display:flex;flex:1;flex-direction:column/);
});

test("desktop DM preserves the two-pane contacts and messages layout", () => {
  assert.match(html, /\.dm-shell\{display:grid;grid-template-columns:290px minmax\(0,1fr\)/);
  assert.match(html, /\.dm-sidebar\{display:flex;flex-direction:column/);
});

test("authenticated identity is normalized and every DM bubble labels its sender",()=>{
  const boot=section("async function boot()","async function friends()");
  const load=section("async function dmLoad()","async function dmSend(");
  assert.match(boot,/user_id:r\.user\.user_id\|\|r\.user\.id/);
  assert.match(load,/const mine=String\(m\.sender_id\)===String\(S\.me\.user_id\|\|S\.me\.id\)/);
  assert.match(load,/dm-bubble-sender/);
  assert.match(load,/m\.display_name/);
  assert.match(load,/S\.me\.display_name/);
});
test("built-in stickers are sent as typed messages and rendered as sticker art",()=>{
  const view=section("function messages()","function stopDm()");
  const send=section("async function dmSendSticker(","async function presenceHeartbeat()");
  const load=section("async function dmLoad()","async function dmSend(");
  assert.match(view,/dmStickerToggle/);
  assert.match(view,/dmStickerPanel/);
  assert.match(view,/DM_STICKERS/);
  assert.match(send,/type:"sticker"/);
  assert.match(send,/stickerId/);
  assert.match(load,/dm-sticker-message/);
  assert.match(load,/message_type/);
});
test("friend list previews recent DM body, type, sender and timestamp",()=>{
  const view=section("function messages()","function stopDm()");
  assert.match(view,/last_message/);
  assert.match(view,/last_message_sender_id/);
  assert.match(view,/last_message_at/);
  assert.match(view,/dm-preview/);
});

test("DM bubbles include sender avatar, clear names, right/left alignment and sent tick",()=>{
  const load=section("async function dmLoad()","async function dmSend(");
  assert.match(load,/dm-sender-avatar/);
  assert.match(load,/senderName/);
  assert.match(load,/mine\?"Kamu · "/);
  assert.match(load,/dm-bubble \\?/);
  assert.match(load,/m\.read_at\?"Dibaca":"Terkirim"/);
  assert.match(html,/\.dm-bubble\.mine\{align-self:flex-end/);
  assert.match(html,/\.dm-bubble\{position:relative;max-width:min\(78%,620px\);align-self:flex-start/);
});
