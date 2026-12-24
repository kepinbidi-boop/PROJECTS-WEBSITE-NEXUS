import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const schema=readFileSync(resolve(root,"apps/api/migrations/0001_initial.sql"),"utf8");
const presenceMigration=readFileSync(resolve(root,"apps/api/migrations/0003_live_presence_room_invites.sql"),"utf8");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");
const web=readFileSync(resolve(root,"apps/web/index.html"),"utf8");
const sqlMatch=api.match(/const FRIEND_ACTIVITY_SQL = \`([\s\S]*?)\`;/);
assert.ok(sqlMatch,"Friend activity SQL must be a named, testable query");
const activitySql=sqlMatch[1];

function createDb(){
  const db=new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys=ON;");
  db.exec(schema);
  db.exec(presenceMigration);
  const addUser=db.prepare("INSERT INTO users(id,email,password_salt,password_hash) VALUES(?,?,?,?)");
  const addProfile=db.prepare("INSERT INTO profiles(user_id,username,friend_tag,display_name,history_visibility) VALUES(?,?,?,?,?)");
  const users=[
    ["me","me@example.invalid","me","Me","private"],
    ["friend-a","a@example.invalid","friend_a","Friend A","friends"],
    ["friend-b","b@example.invalid","friend_b","Friend B","public"],
    ["friend-private-history","private@example.invalid","private_history","Private History","private"],
    ["friend-private-room","room@example.invalid","private_room","Private Room","friends"],
    ["friend-stale","stale@example.invalid","stale_friend","Stale Friend","friends"],
    ["stranger","stranger@example.invalid","stranger","Stranger","public"]
  ];
  for(const [id,email,username,displayName,visibility] of users){
    addUser.run(id,email,"salt","hash");
    addProfile.run(id,username,username+"#0001",displayName,visibility);
  }
  const addFriend=db.prepare("INSERT INTO friendships(user_id,friend_id) VALUES('me',?)");
  for(const id of ["friend-a","friend-b","friend-private-history","friend-private-room","friend-stale"])addFriend.run(id);

  const addRoom=db.prepare("INSERT INTO rooms(id,title,owner_id,visibility,video_id,video_url) VALUES(?,?,?,?,?,?)");
  addRoom.run("room-active","Public lounge","friend-a","public","public00001","https://youtu.be/public00001");
  addRoom.run("room-ended","Public cinema","friend-b","public","public00002","https://youtu.be/public00002");
  addRoom.run("room-private-history","Public history","friend-private-history","public","public00003","https://youtu.be/public00003");
  addRoom.run("room-private","Private room title","friend-private-room","private","private0001","https://youtu.be/private0001");
  addRoom.run("room-stale","Stale public room","friend-stale","public","stale000001","https://youtu.be/stale000001");
  addRoom.run("room-stranger","Stranger public room","stranger","public","stranger0001","https://youtu.be/stranger0001");

  const addMember=db.prepare("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer')");
  addMember.run("room-active","friend-a");
  addMember.run("room-stale","friend-stale");

  const addSession=db.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at,last_seen_at) VALUES(?,?,?,datetime('now','+1 day'),?)");
  addSession.run("session-active","friend-a","hash-active", "CURRENT_TIMESTAMP");
  addSession.run("session-stale","friend-stale","hash-stale", "datetime('now','-2 minutes')");

  const addWatch=db.prepare("INSERT INTO watch_sessions(id,room_id,user_id,video_id,video_title,started_at,ended_at,duration_seconds) VALUES(?,?,?,?,?,?,?,?)");
  addWatch.run("watch-active","room-active","friend-a","public00001","Currently watching", "datetime('now','-3 minutes')", null, 0);
  addWatch.run("watch-old","room-active","friend-a","public00001","Earlier public session", "datetime('now','-2 days')", "datetime('now','-2 days','+15 minutes')", 900);
  addWatch.run("watch-ended","room-ended","friend-b","public00002","Finished public session", "datetime('now','-1 day')", "datetime('now','-1 day','+20 minutes')", 1200);
  addWatch.run("watch-private-history","room-private-history","friend-private-history","public00003","Must remain hidden", "datetime('now','-1 hour')", "datetime('now','-30 minutes')", 1800);
  addWatch.run("watch-private-room","room-private","friend-private-room","private0001","Private movie", "datetime('now','-1 hour')", "datetime('now','-30 minutes')", 1800);
  addWatch.run("watch-stale","room-stale","friend-stale","stale000001","Stale session", "datetime('now','-2 minutes')", null, 0);
  addWatch.run("watch-stranger","room-stranger","stranger","stranger0001","Not a friend", "datetime('now','-1 hour')", "datetime('now','-30 minutes')", 1800);
  return db;
}

test("friend activity returns one latest public-room activity per eligible friend",()=>{
  const db=createDb();
  try{
    const rows=db.prepare(activitySql).all("me",30);
    assert.deepEqual(rows.map(row=>row.user_id).sort(),["friend-a","friend-b"]);
    const active=rows.find(row=>row.user_id==="friend-a");
    const ended=rows.find(row=>row.user_id==="friend-b");
    assert.equal(active.activity_state,"watching");
    assert.equal(active.room_title,"Public lounge");
    assert.equal(active.video_title,"Currently watching");
    assert.equal(ended.activity_state,"watched");
    assert.equal(ended.room_title,"Public cinema");
    assert.equal(rows.length,2);
  }finally{db.close()}
});

test("private history, private rooms, stale active sessions and non-friends are excluded",()=>{
  const db=createDb();
  try{
    const rows=db.prepare(activitySql).all("me",30);
    const visibleIds=new Set(rows.map(row=>row.user_id));
    for(const hidden of ["friend-private-history","friend-private-room","friend-stale","stranger"])assert.equal(visibleIds.has(hidden),false,hidden+" must not appear in friend activity");
    assert.doesNotMatch(activitySql,/invite_token_hash|inviteToken|password_hash|token_hash/i);
    assert.match(activitySql,/p\.history_visibility IN \('public','friends'\)/);
    assert.match(activitySql,/r\.visibility='public'/);
    assert.match(activitySql,/s\.last_seen_at>=datetime\('now','-30 seconds'\)/);
    assert.match(activitySql,/rm\.left_at IS NULL/);
    assert.match(activitySql,/datetime\('now','-7 days'\)/);
  }finally{db.close()}
});

test("the API activity route clamps results and runs behind authentication",()=>{
  const routeStart=api.indexOf('if (path === "/api/friends/activity" && request.method === "GET")');
  const routeEnd=api.indexOf('if (path === "/api/room-invites" && request.method === "GET")',routeStart);
  const authGate=api.indexOf("const user = await currentUser(request,env);");
  assert.ok(routeStart>authGate&&routeEnd>routeStart);
  const route=api.slice(routeStart,routeEnd);
  assert.match(route,/Number\.parseInt/);
  assert.match(route,/Math\.min\(30,Math\.max\(1,requestedLimit\)\)/);
  assert.match(route,/prepare\(FRIEND_ACTIVITY_SQL\)\.bind\(user\.id,limit\)/);
  assert.match(route,/activities:rows\.results/);
});

test("activity navigation and UI explain the privacy boundary",()=>{
  assert.match(web,/data-screen="activity"/);
  assert.match(web,/S\.screen==="activity"\)friendActivity\(\)/);
  assert.match(web,/async function loadFriendActivity\(/);
  assert.match(web,/\/friends\/activity\?limit=24/);
  assert.match(web,/Room private tidak pernah ditampilkan di panel ini/);
  assert.match(web,/target="_blank" rel="noopener noreferrer"/);
  assert.match(web,/data-activity-profile/);
});

test("Worker app HTML remains byte-identical to the editable web source",()=>{
  const firstLine=api.split("\n",1)[0];
  const match=firstLine.match(/^const APP_HTML = (.*);$/);
  assert.ok(match,"APP_HTML must be a JSON string on the first line");
  assert.equal(JSON.parse(match[1]),web);
});
