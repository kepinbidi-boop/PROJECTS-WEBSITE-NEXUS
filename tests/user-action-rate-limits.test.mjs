import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { consumeUserActionLimit } from "../apps/api/src/index.js";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");
const migration=readFileSync(resolve(root,"apps/api/migrations/0002_auth_rate_limits.sql"),"utf8");

function createD1(){
  const db=new DatabaseSync(":memory:");
  db.exec(migration);
  return {
    db,
    adapter:{
      prepare(sql){
        return {
          bind(...values){
            return {
              first:async()=>db.prepare(sql).get(...values)
            };
          }
        };
      }
    }
  };
}

test("authenticated action throttling allows the configured number then blocks with a retry window",async()=>{
  const {db,adapter}=createD1();
  try{
    const first=await consumeUserActionLimit(adapter,"user-a","dm-message",2,60,1000);
    const second=await consumeUserActionLimit(adapter,"user-a","dm-message",2,60,1001);
    const blocked=await consumeUserActionLimit(adapter,"user-a","dm-message",2,60,1002);
    assert.equal(first.allowed,true);
    assert.equal(second.allowed,true);
    assert.equal(blocked.allowed,false);
    assert.equal(blocked.attempts,3);
    assert.equal(blocked.retryAfterSeconds,60);
    const stillBlocked=await consumeUserActionLimit(adapter,"user-a","dm-message",2,60,1030);
    assert.equal(stillBlocked.allowed,false);
    const reset=await consumeUserActionLimit(adapter,"user-a","dm-message",2,60,1062);
    assert.equal(reset.allowed,true);
    assert.equal(reset.attempts,1);
  }finally{db.close()}
});

test("rate-limit buckets are isolated by user and action",async()=>{
  const {db,adapter}=createD1();
  try{
    const blocked=await consumeUserActionLimit(adapter,"user-a","room-message",1,60,2000);
    const userB=await consumeUserActionLimit(adapter,"user-b","room-message",1,60,2000);
    const otherAction=await consumeUserActionLimit(adapter,"user-a","dm-message",1,60,2000);
    assert.equal(blocked.allowed,true);
    assert.equal(userB.allowed,true);
    assert.equal(otherAction.allowed,true);
    const repeated=await consumeUserActionLimit(adapter,"user-a","room-message",1,60,2001);
    assert.equal(repeated.allowed,false);
  }finally{db.close()}
});

test("the user action limiter hashes identities and rejects malformed bucket names",async()=>{
  const {db,adapter}=createD1();
  try{
    await assert.rejects(
      consumeUserActionLimit(adapter,"","dm-message",2,60,3000),
      /Invalid user action rate-limit identity/
    );
    await assert.rejects(
      consumeUserActionLimit(adapter,"user-a","DM MESSAGE",2,60,3000),
      /Invalid user action rate-limit identity/
    );
    const row=db.prepare("SELECT bucket_key FROM auth_rate_limits").get();
    assert.equal(row,undefined);
  }finally{db.close()}
});

test("message, friendship, room creation and playback writes are protected before persistence",()=>{
  const cases=[
    {route:'if (path === "/api/friend-requests" && request.method === "POST")',action:'"friend-request"',write:'INSERT INTO friend_requests'},
    {route:'if (path === "/api/dm" && request.method === "POST")',action:'"dm-message"',write:'INSERT INTO dm_messages'},
    {route:'if (path === "/api/rooms" && request.method === "POST")',action:'"room-create"',write:'INSERT INTO rooms'},
    {route:'if (action === "messages" && request.method === "POST")',action:'"room-message"',write:'INSERT INTO room_messages'},
    {route:'if (action === "playback" && request.method === "POST")',action:'"playback-update"',write:'UPDATE rooms SET playback_state='}
  ];
  for(const item of cases){
    const start=api.indexOf(item.route);
    assert.ok(start>=0,item.route+" exists");
    const next=api.indexOf("\n  if (",start+10);
    const route=api.slice(start,next<0?api.length:next);
    const limit=route.indexOf(item.action);
    const write=route.indexOf(item.write);
    assert.ok(limit>=0,item.action+" must be enforced");
    assert.ok(write>limit,item.action+" must run before the write");
    assert.match(route,/enforceUserActionLimit/);
  }
});

test("blocked authenticated actions return HTTP 429 with Retry-After",()=>{
  assert.match(api,/return response\(\{error:message\},429,\{"Retry-After":String\(Math\.max\(1,status\.retryAfterSeconds\)\)\}\)/);
  assert.match(api,/export async function consumeUserActionLimit/);
  assert.match(api,/sha256\("user-action:"\+userId\+":"\+action\)/);
});
