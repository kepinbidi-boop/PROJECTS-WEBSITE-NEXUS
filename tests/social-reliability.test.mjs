import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const web=readFileSync(resolve(root,"apps/web/index.html"),"utf8");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");

test("presence is refreshed immediately when a throttled mobile tab becomes visible or online",()=>{
 assert.match(web,/document\.addEventListener\(["']visibilitychange["']/);
 assert.match(web,/window\.addEventListener\(["']online["']/);
 assert.match(web,/document\.visibilityState==="visible"/);
 assert.match(web,/presenceHeartbeat\(\)\.catch/);
});
test("mobile background does not force a premature manual offline status",()=>{
 const heartbeat=web.slice(web.indexOf("function presenceHeartbeat()"),web.indexOf("function stopSocialServices()"));
 assert.match(heartbeat,/disconnectPresence/);
 assert.match(heartbeat,/pagehide/);
 assert.doesNotMatch(heartbeat,/visibilitychange[^;]*disconnectPresence/);
});
test("YouTube Live ended and transient errors expose an in-room reconnect action",()=>{
 const player=web.slice(web.indexOf("function player(videoId)"),web.indexOf("async function sendRoom("));
 assert.match(player,/S\.room\.videoKind==="live"/);
 assert.match(player,/retryLivePlayback/);
 assert.match(player,/Coba sambungkan Live/);
 assert.match(player,/showFallback/);
 assert.match(web,/function retryLivePlayback\(/);
});
test("reconnect reloads the same room video without leaving or closing the room",()=>{
 const retry=web.slice(web.indexOf("function retryLivePlayback("),web.indexOf("async function sendRoom("));
 assert.match(retry,/const videoId=S\.room\.videoId/);
 assert.match(retry,/player\(videoId\)/);
 assert.doesNotMatch(retry,/leaveRoom|closeRoom/);
});
