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
  assert.ok(api.includes('/api/presence/disconnect'));
  assert.ok(api.includes("last_seen_at=datetime('now','-2 minutes')"));
  assert.ok(api.includes("token_hash=? AND user_id=?"));
  const close=section(html,'function disconnectPresence(', 'function startSocialServices(');
  assert.ok(close.includes("keepalive:true"));
  assert.ok(close.includes("Authorization"));
  assert.ok(html.includes('addEventListener("pagehide",disconnectPresence)'));
});
test("presence has a bounded freshness window and heartbeats refresh it frequently",()=>{
  assert.ok(api.includes("last_seen_at>=datetime('now','-30 seconds')"));
  assert.ok(html.includes("S.presenceTimer=setInterval(()=>presenceHeartbeat().catch(()=>{}),15000)"));
});
test("live playback synchronization never seeks the live stream timeline",()=>{
  const sync=section(html,"function sync(p,createdAt=null)","function stopRoom()");
  assert.ok(sync.includes('const isLive=S.room?.videoKind==="live"'));
  assert.ok(sync.includes("if(!isLive&&Math.abs((S.player.getCurrentTime()||0)-target)>2.5)S.player.seekTo(target,true)"));
  assert.ok(!sync.includes("if(Math.abs((S.player.getCurrentTime()||0)-target)>2.5)S.player.seekTo"));
  const player=section(html,"function player(videoId)","async function sendRoom(");
  assert.ok(player.includes('const seconds=S.room.videoKind==="live"?0:(S.player.getCurrentTime()||0)'));
  assert.ok(player.includes("showLiveReconnect") && player.includes("Coba sambungkan Live"));
});
test("live ended event is treated as a temporary signal interruption, not an ended VOD",()=>{
  const player=section(html,"function player(videoId)","async function sendRoom(");
  assert.ok(player.includes("if(isLive&&e.data===YT.PlayerState.ENDED)"));
  const liveEnded=section(player,"if(isLive&&e.data===YT.PlayerState.ENDED){","if(S.room.ownerId!==S.me.user_id)return;");
  assert.ok(liveEnded.includes("showLiveReconnect") && liveEnded.includes("Sinyal Live terputus sementara. Room tetap aktif."));
  assert.ok(liveEnded.includes('state:"buffering"'));
  assert.ok(liveEnded.includes("return;"));
  const liveError=section(player,"onError:e=>","\n    }});");
  assert.ok(liveError.includes("showLiveReconnect"));
  assert.ok(liveError.includes("S.room.ownerId===S.me.user_id"));
  assert.ok(liveError.includes('state:"buffering"'));
});
test("current user API identity exposes both legacy id and canonical user_id",()=>{
  const current=section(api,"async function currentUser(","async function issueSession(");
  assert.ok(current.includes("u.id AS user_id"));
});
test("host can explicitly classify a standard watch URL as a YouTube Live stream",()=>{
  const create=section(api,'if (path === "/api/rooms" && request.method === "POST")','if (path === "/api/rooms/search" && request.method === "GET")');
  assert.ok(create.includes("const requestedKind=data?.videoKind"));
  assert.ok(create.includes('requestedKind==="live"?"live"'));
  const form=section(html,"function createRoomDialog()","async function joinRoom(");
  assert.ok(form.includes('name="videoKind"'));
  assert.ok(form.includes('value="auto"'));
  assert.ok(form.includes('value="live"'));
});
