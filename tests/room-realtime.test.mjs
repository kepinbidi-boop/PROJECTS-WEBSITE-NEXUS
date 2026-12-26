import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");
const web=readFileSync(resolve(root,"apps/web/index.html"),"utf8");

class FakeResponse {
  constructor(body=null,init={}){this.body=body;this.status=init.status||200;this.headers=init.headers||{};this.webSocket=init.webSocket||null;}
  static json(body,init={}){return new FakeResponse(body,{...init,headers:{"content-type":"application/json",...(init.headers||{})}});}
}
function createHub(ctx){
  const start=api.indexOf("export class RoomHub {");
  const end=api.indexOf("\nexport default {",start);
  assert.notEqual(start,-1,"RoomHub class must be exported");
  assert.notEqual(end,-1,"RoomHub class end marker must exist");
  const source=api.slice(start,end).replace(/^export /,"");
  const sandbox={Response:FakeResponse,URL,WebSocketPair:class{constructor(){return sandbox.pair;}},Date,Set,JSON};
  runInNewContext(source+"\nthis.RoomHub=RoomHub;",sandbox);
  return new sandbox.RoomHub(ctx,{});
}

test("room WebSocket handshake is protected by active room membership and bearer subprotocol",()=>{
  const route=api.slice(api.indexOf("const roomMatch = path.match"),api.indexOf('if (path === "/api/history"',api.indexOf("const roomMatch = path.match")));
  assert.match(api,/function bearer\(request\)[\s\S]*?Upgrade[^}]+Sec-WebSocket-Protocol/);
  assert.ok(route.indexOf('if (!membership) return fail("Kamu tidak memiliki akses ke room ini.",403);')<route.indexOf('if (action === "socket" && request.method === "GET")'));
  assert.match(route,/protocols\.includes\("wt\.v1"\)/);
  assert.match(route,/env\.ROOM_HUB\.idFromName\(roomId\)/);
  assert.match(route,/X-WT-User/);
});

test("RoomHub accepts WebSocket upgrades and selects only the public wt.v1 protocol",async()=>{
  let accepted=null;
  const client={client:true};
  const server={send(){},close(){},serializeAttachment(){}};
  const ctx={acceptWebSocket(ws){accepted=ws;},getWebSockets(){return accepted?[accepted]:[];}};
  const Hub=createHub(ctx);
  const sandboxPair=[client,server];
  // The fake pair is supplied through the VM's WebSocketPair constructor.
  const start=api.indexOf("export class RoomHub {"),end=api.indexOf("\nexport default {",start);
  const source=api.slice(start,end).replace(/^export /,"");
  const box={Response:FakeResponse,URL,Date,Set,JSON,pair:sandboxPair,WebSocketPair:class{constructor(){return box.pair;}}};
  runInNewContext(source+"\nthis.RoomHub=RoomHub;",box);
  const hub=new box.RoomHub(ctx,{});
  const response=await hub.fetch({url:"https://room-hub/connect",headers:new Headers({"Upgrade":"websocket","X-WT-User":"user-1"})});
  assert.equal(response.status,101);
  assert.equal(response.webSocket,client);
  assert.equal(response.headers["Sec-WebSocket-Protocol"],"wt.v1");
  assert.equal(accepted,server);
});

test("RoomHub broadcasts only supported persisted room events to connected sockets",async()=>{
  const sentA=[],sentB=[];
  const ctx={acceptWebSocket(){},getWebSockets(){return [{send:x=>sentA.push(x)},{send:x=>sentB.push(x)}];}};
  const hub=createHub(ctx);
  const event={eventType:"message.created",payload:{id:"m1",body:"halo"},createdAt:"2026-12-24T00:00:00.000Z"};
  const result=await hub.fetch({url:"https://room-hub/broadcast",method:"POST",json:async()=>event});
  assert.equal(result.status,200);
  assert.equal(sentA.length,1);
  assert.equal(sentB.length,1);
  assert.deepEqual(JSON.parse(sentA[0]),event);
  const rejected=await hub.fetch({url:"https://room-hub/broadcast",method:"POST",json:async()=>({eventType:"arbitrary.command"})});
  assert.equal(rejected.status,400);
});

test("RoomHub answers client heartbeat pings without allowing client-side room mutations",()=>{
  const ctx={acceptWebSocket(){},getWebSockets(){return [];}};
  const hub=createHub(ctx);
  const sent=[];
  const socket={deserializeAttachment:()=>({userId:"user-1"}),send:x=>sent.push(JSON.parse(x)),close:(code,reason)=>sent.push({closed:code,reason})};
  hub.webSocketMessage(socket,JSON.stringify({type:"ping",at:123}));
  assert.equal(sent[0].eventType,"pong");
  assert.equal(sent[0].at,123);
  hub.webSocketMessage(socket,JSON.stringify({type:"close-room"}));
  assert.equal(sent[1].closed,1008);
});

test("room WebSocket client reconnects with polling fallback and never places session token in URL",()=>{
  assert.match(web,/new WebSocket\(endpoint\.toString\(\),\["wt\.v1","bearer\."\+S\.token\]\)/);
  assert.match(web,/endpoint=new URL\(API\+"\/rooms\/"\+encodeURIComponent\(roomId\)\+"\/socket",location\.origin\)/);
  assert.match(web,/setRoomPollInterval\(10000\)/);
  assert.match(web,/setRoomPollInterval\(1600\)/);
  assert.match(web,/Math\.pow\(2,Math\.min\(S\.roomSocketAttempts\+\+,4\)\)/);
  assert.match(web,/S\.roomSocketPing=setInterval/);
  assert.doesNotMatch(web,/socketUrl.*\?token=/);
});

test("room events still have a database polling fallback and socket cleanup on exit",()=>{
  assert.match(api,/INSERT INTO room_events[\s\S]*?notifyRoom\(env,roomId,"message\.created"/);
  assert.match(api,/notifyRoom\(env,roomId,"playback\.changed"/);
  assert.match(web,/async function pollRoomEvents\(\)/);
  assert.match(web,/connectRoomSocket\(\)/);
  const stop=web.slice(web.indexOf("function stopRoom()"),web.indexOf("async function leaveRoom("));
  assert.match(stop,/clearTimeout\(S\.roomSocketRetry\)/);
  assert.match(stop,/clearInterval\(S\.roomSocketPing\)/);
  assert.match(stop,/S\.roomSocket\.close/);
});
