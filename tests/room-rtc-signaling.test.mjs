import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const api=readFileSync(resolve(process.cwd(),"apps/api/src/index.js"),"utf8");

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
