import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");
const html=readFileSync(resolve(root,"apps/web/index.html"),"utf8");
function section(source,start,end){
  const i=source.indexOf(start),j=source.indexOf(end,i+start.length);
  assert.notEqual(i,-1,"missing "+start);assert.notEqual(j,-1,"missing "+end);
  return source.slice(i,j);
}
test("browser close marks only the current session stale without logging the user out",()=>{
  assert.match(api,/\/api\/presence\/disconnect/);
  assert.match(api,/last_seen_at=datetime\('now','-2 minutes'\)/);
  assert.match(api,/token_hash=\? AND user_id=\?/);
  const close=section(html,'function disconnectPresence(', 'function startSocialServices(');
  assert.match(close,/keepalive:true/);
  assert.match(close,/Authorization/);
  assert.match(html,/addEventListener\(["']pagehide["']/);
});
test("presence has a bounded freshness window and heartbeats refresh it frequently",()=>{
  assert.match(api,/last_seen_at>=datetime\('now','-60 seconds'\)/);
  assert.match(html,/presenceTimer=setInterval\(\(\)=>presenceHeartbeat\(\)\.catch\(\{\}\),15000\)/);
});
test("live playback synchronization never seeks the live stream timeline",()=>{
  const sync=section(html,"function sync(p,createdAt=null)","function stopRoom()");
  assert.match(sync,/S\.room\.videoKind==="live"/);
  assert.match(sync,/if\(!isLive[\s\S]*?seekTo/);
  const player=section(html,"function player(videoId)","async function sendRoom(");
  assert.match(player,/videoKind==="live"\?0:/);
  assert.match(player,/Live terhenti/);
});
test("live ended event does not become a video-ended room state",()=>{
  const player=section(html,"function player(videoId)","async function sendRoom(");
  assert.match(player,/ENDED[\s\S]*?videoKind==="live"/);
  assert.match(player,/room tetap aktif/);
  assert.match(player,/return;/);
});

test("current user API identity exposes both legacy id and canonical user_id",()=>{
  const current=section(api,"async function currentUser(","async function issueSession(");
  assert.match(current,/u\.id AS user_id/);
});

test("host can explicitly classify a standard watch URL as a YouTube Live stream",()=>{
  const create=section(api,'if (path === "/api/rooms" && request.method === "POST")','if (path === "/api/rooms/search" && request.method === "GET")');
  assert.match(create,/data\?\.videoKind/);
  assert.match(create,/videoKind==="live"\?"live"/);
  const form=section(html,"function createRoomDialog()","async function joinRoom(");
  assert.match(form,/name="videoKind"/);
  assert.match(form,/value="auto"/);
  assert.match(form,/value="live"/);
});
