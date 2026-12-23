import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const html=readFileSync(resolve(root,"apps/web/index.html"),"utf8");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");
const migration=readFileSync(resolve(root,"apps/api/migrations/0004_dm_stickers.sql"),"utf8");
function section(source,start,end){
  const i=source.indexOf(start),j=source.indexOf(end,i+start.length);
  assert.notEqual(i,-1,"missing "+start);assert.notEqual(j,-1,"missing "+end);
  return source.slice(i,j);
}

test("authenticated /me user exposes the canonical user_id used by the browser",()=>{
  const current=section(api,"async function currentUser(","async function issueSession(");
  assert.match(current,/u\.id AS user_id/);
});
test("DM bubbles distinguish self right and friend left and visibly label each sender",()=>{
  const load=section(html,"async function dmLoad()","async function dmSend(");
  assert.match(load,/const mine=String\(m\.sender_id\)===String\(S\.me\.user_id\|\|S\.me\.id\)/);
  assert.match(load,/mine\?"mine":""/);
  assert.match(load,/dm-bubble-sender/);
  assert.match(load,/S\.me\.display_name/);
  assert.match(load,/m\.display_name/);
});
test("DM sends and renders a safe whitelisted sticker message type",()=>{
  assert.match(migration,/message_type TEXT NOT NULL DEFAULT 'text'/);
  assert.match(migration,/sticker_id TEXT/);
  const post=section(api,'if (path === "/api/dm" && request.method === "POST")','if (path === "/api/rooms" && request.method === "GET")');
  assert.match(post,/DM_STICKERS/);
  assert.match(post,/message_type/);
  assert.match(post,/sticker_id/);
  const view=section(html,"function messages()","function stopDm()");
  assert.match(view,/dmStickerToggle/);
  assert.match(view,/dmStickerPanel/);
  assert.match(view,/DM_STICKERS/);
  assert.match(html,/function dmSendSticker\(/);
});
test("DM contact list previews latest message and conversation time",()=>{
  const friends=section(api,'if (path === "/api/friends" && request.method === "GET")','if (path === "/api/room-invites" && request.method === "GET")');
  assert.match(friends,/last_message/);
  assert.match(friends,/last_message_at/);
  const view=section(html,"function messages()","function stopDm()");
  assert.match(view,/last_message/);
  assert.match(view,/last_message_at/);
});
