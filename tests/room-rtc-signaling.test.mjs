import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const api=readFileSync(resolve(process.cwd(),"apps/api/src/index.js"),"utf8");
const web=readFileSync(resolve(process.cwd(),"apps/web/index.html"),"utf8");

test("RTC signaling membership lookup passes the full Worker env binding",()=>{
  const memberHelper=api.match(/async function roomMember\(env,\s*roomId,\s*userId\)\s*\{[\s\S]*?\n\}/);
  assert.ok(memberHelper,"roomMember helper must exist");
  assert.match(memberHelper[0],/env\.DB\.prepare\(/);

  const routeStart=api.indexOf('if(action==="rtc-signals"&&request.method==="POST"){');
  const routeEnd=api.indexOf('if (action === "socket" && request.method === "GET")',routeStart);
  assert.ok(routeStart>=0,"RTC signaling POST route must exist");
  assert.ok(routeEnd>routeStart,"RTC signaling route must end before socket route");
  const route=api.slice(routeStart,routeEnd);

  assert.match(route,/roomMember\(env,\s*roomId,\s*toUserId\)/,
    "recipient membership must receive the complete Worker env object");
  assert.doesNotMatch(route,/roomMember\(env\.DB\s*,/,
    "passing env.DB would make roomMember read env.DB.prepare from undefined");
});

test("RTC signaling validates destination membership before writing a signal",()=>{
  const start=api.indexOf('if(action==="rtc-signals"&&request.method==="POST"){');
  const end=api.indexOf('if (action === "socket" && request.method === "GET")',start);
  const route=api.slice(start,end);
  const memberCheck=route.indexOf("await roomMember(env,roomId,toUserId)");
  const insert=route.indexOf("INSERT INTO room_rtc_signals");
  assert.ok(memberCheck>=0);
  assert.ok(insert>memberCheck,"signal insertion must happen after recipient membership is checked");
});

test("new public-room members capture the RTC cursor before peers are notified",()=>{
  const start=api.indexOf('if (!action && request.method === "GET")');
  const end=api.indexOf('if (action === "join" && request.method === "POST")',start);
  const route=api.slice(start,end);
  const cursor=route.indexOf('SELECT COALESCE(MAX(id),0) AS cursor FROM room_rtc_signals');
  const notify=route.indexOf('notifyRoom(env,roomId,"member.joined"');
  assert.ok(cursor>=0&&notify>cursor,"cursor must be captured before notifying existing room members");
  assert.match(route,/events:\(events\.results \|\| \[\]\)\.reverse\(\),rtcSignalCursor/);
});

test("private-room joins return a cursor captured before notifying existing peers",()=>{
  const start=api.indexOf('if (action === "join" && request.method === "POST")');
  const end=api.indexOf('const membership = await roomMember(env,roomId,user.id);',start);
  const route=api.slice(start,end);
  const cursor=route.indexOf('SELECT COALESCE(MAX(id),0) AS cursor FROM room_rtc_signals');
  const notify=route.indexOf('notifyRoom(env,roomId,"member.joined"');
  assert.ok(cursor>=0&&notify>cursor);
  assert.match(route,/return response\(\{ok:true,rtcSignalCursor\}\)/);
});

test("the client polls from the server cursor instead of skipping signals sent during join",()=>{
  assert.match(web,/let rtcSignalCursor=null;/);
  assert.match(web,/pollRoom\(rtcSignalCursor\)/);
  assert.match(web,/function pollRoom\(initialCursor=null\)/);
  assert.match(web,/async function startRoomRtcSignalPolling\(initialCursor=null\)/);
  assert.match(web,/initialCursor!==null&&Number\.isSafeInteger\(Number\(initialCursor\)\)/);
  assert.match(web,/startRoomRtcSignalPolling\(initialCursor\)/);
});

test("only the deterministic room peer initiates an SDP offer",()=>{
  const start=web.indexOf("async function startRoomOffer");
  const end=web.indexOf("\nfunction reconcileRoomPeers",start);
  const offer=web.slice(start,end);
  assert.match(offer,/!shouldInitiateRoomOffer\(peerId\)/);
  assert.match(web,/function shouldInitiateRoomOffer\(peerId\)/);
});

test("activating a microphone renegotiates the SDP with a single designated offerer",()=>{
  assert.match(web,/record\.transceiver\.direction=localTrack\?"sendrecv":"recvonly"/);
  assert.match(web,/requestRoomRenegotiation\(peerId,record\)/);
  assert.match(web,/signal\.type==="renegotiate"/);
  assert.match(web,/maybeStartRoomRenegotiation\(peerId,record\)/);
  assert.match(web,/!shouldInitiateRoomOffer\(peerId\)/);
});

test("answerer refreshes the local audio sender and SDP direction before answering a renegotiation offer",()=>{
  const handler=web.slice(web.indexOf("async function handleRoomSignal"),web.indexOf("function maybeStartRoomRenegotiation"));
  const sync=handler.indexOf("await syncRoomPeerSender(record)");
  const answer=handler.indexOf("await pc.createAnswer()");
  assert.ok(sync>=0&&answer>sync,"sender refresh must finish before createAnswer");
  assert.match(web,/record\.transceiver\.direction=localTrack\?"sendrecv":"recvonly"/);
  assert.match(web,/await record\.transceiver\.sender\.replaceTrack\(localTrack\)/);
});

test("RTC polling cursor is scoped to the receiving room member",()=>{
  const start=api.indexOf('if(action==="rtc-signals"&&request.method==="GET"){');
  const end=api.indexOf('if(action==="rtc-signals"&&request.method==="POST"){',start);
  const route=api.slice(start,end);
  assert.match(route,/WHERE room_id=\? AND to_user_id=\?/);
  assert.match(route,/bind\(roomId,user\.id,after\)/);
  assert.match(route,/WHERE room_id=\? AND to_user_id=\?/);
  assert.doesNotMatch(route,/if\(row\.to_user_id!==user\.id\)continue/);
});
