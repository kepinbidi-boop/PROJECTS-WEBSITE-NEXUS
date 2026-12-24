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

function isoOffset(milliseconds){
  return new Date(Date.now()+milliseconds).toISOString().replace("T"," ").replace("Z","");
}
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
  db.exec("UPDATE profiles SET profile_visibility='private' WHERE user_id='friend-private-history'; UPDATE profiles SET profile_visibility='friends' WHERE user_id='friend-private-room';");
  const addFriend=db.prepare("INSERT INTO friendships(user_id,friend_id) VALUES('me',?)");
  for(const id of ["friend-a","friend-b","friend-private-history","friend-private-room","friend-stale"])addFriend.run(id);

  const addRoom=db.prepare("INSERT INTO rooms(id,title,owner_id,visibility,video_id,video_url) VALUES(?,?,?,?,?,?)");
  addRoom.run("room-active","Public lounge","friend-a","public","public00001","https://youtu.be/public00001");
  addRoom.run("room-ended","Public cinema","friend-b","public","public00002","https://youtu.be/public00002");
  addRoom.run("room-private-history","Public history","friend-private-history","public","public00003","https://youtu.be/public00003");
  addRoom.run("room-private","Private room title","friend-private-room","private","private0001","https://youtu.be/private0001");
  addRoom.run("room-stale","Stale public room","friend-stale","public","stale000001","https://youtu.be/stale000001");
  addRoom.run("room-stranger","Stranger public room","stranger","public","strang00001","https://youtu.be/strang00001");

  const addMember=db.prepare("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer')");
  addMember.run("room-active","friend-a");
  addMember.run("room-stale","friend-stale");

  const addSession=db.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at,last_seen_at) VALUES(?,?,?,datetime('now','+1 day'),?)");
  addSession.run("session-active","friend-a","hash-active",isoOffset(0));
  addSession.run("session-stale","friend-stale","hash-stale",isoOffset(-12*60*1000));

  const addWatch=db.prepare("INSERT INTO watch_sessions(id,room_id,user_id,video_id,video_title,started_at,ended_at,duration_seconds) VALUES(?,?,?,?,?,?,?,?)");
  addWatch.run("watch-active","room-active","friend-a","public00001","Currently watching",isoOffset(-180000),null,0);
  addWatch.run("watch-old","room-active","friend-a","public00001","Earlier public session",isoOffset(-2*86400000),isoOffset(-2*86400000+900000),900);
  addWatch.run("watch-ended","room-ended","friend-b","public00002","Finished public session",isoOffset(-86400000),isoOffset(-86400000+1200000),1200);
  addWatch.run("watch-private-history","room-private-history","friend-private-history","public00003","Must remain hidden",isoOffset(-3600000),isoOffset(-1800000),1800);
  addWatch.run("watch-private-room","room-private","friend-private-room","private0001","Private movie",isoOffset(-3600000),isoOffset(-1800000),1800);
  addWatch.run("watch-private-room-public","room-active","friend-private-room","public00001","Public movie",isoOffset(-8*86400000),isoOffset(-8*86400000+1800000),1800);
  addWatch.run("watch-stale","room-stale","friend-stale","stale000001","Stale session",isoOffset(-15*60*1000),null,0);
  addWatch.run("watch-stranger","room-stranger","stranger","strang00001","Not a friend",isoOffset(-3600000),isoOffset(-1800000),1800);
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
  assert.match(web,/room privat tidak pernah ditampilkan di panel ini/i);
  assert.match(web,/target="_blank" rel="noopener noreferrer"/);
  assert.match(web,/data-activity-profile/);
});

test("Worker app HTML remains byte-identical to the editable web source",()=>{
  const firstLine=api.split("\n",1)[0];
  const match=firstLine.match(/^const APP_HTML = (.*);$/);
  assert.ok(match,"APP_HTML must be a JSON string on the first line");
  assert.equal(JSON.parse(match[1]),web);
});


const tagSearchMatch=api.match(/const FRIEND_TAG_SEARCH_SQL = \`([\s\S]*?)\`;/);
const profileStatsMatch=api.match(/const PROFILE_HISTORY_STATS_SQL = \`([\s\S]*?)\`;/);
const profileHistoryMatch=api.match(/const PROFILE_HISTORY_SQL = \`([\s\S]*?)\`;/);
const staleFinalizeMatch=api.match(/const FINALIZE_STALE_WATCH_SESSIONS_SQL = \`([\s\S]*?)\`;/);
assert.ok(tagSearchMatch&&profileStatsMatch&&profileHistoryMatch&&staleFinalizeMatch,"Privacy and session recovery SQL statements must be named and testable");
const tagSearchSql=tagSearchMatch[1];
const profileStatsSql=profileStatsMatch[1];
const profileHistorySql=profileHistoryMatch[1];
const staleFinalizeSql=staleFinalizeMatch[1];

test("Friend Tag search does not reveal friends-only or private profiles to non-friends",()=>{
  const db=createDb();
  try{
    const hiddenPrivate=db.prepare(tagSearchSql).all("private_history#0001","stranger","stranger");
    const hiddenFriends=db.prepare(tagSearchSql).all("private_room#0001","stranger","stranger");
    const friendPrivate=db.prepare(tagSearchSql).all("private_history#0001","me","me");
    const friendFriends=db.prepare(tagSearchSql).all("private_room#0001","me","me");
    assert.equal(hiddenPrivate.length,0);
    assert.equal(hiddenFriends.length,0);
    assert.equal(friendPrivate.length,1);
    assert.equal(friendFriends.length,1);
  }finally{db.close()}
});

test("shared profile history excludes private-room sessions but the owner can see their own sessions",()=>{
  const db=createDb();
  try{
    const friendStats=db.prepare(profileStatsSql).get("friend-private-room",0);
    const ownStats=db.prepare(profileStatsSql).get("friend-private-room",1);
    const friendHistory=db.prepare(profileHistorySql).all("friend-private-room",0);
    const ownHistory=db.prepare(profileHistorySql).all("friend-private-room",1);
    assert.equal(friendStats.sessions,1);
    assert.equal(ownStats.sessions,2);
    assert.equal(friendHistory.length,1);
    assert.equal(friendHistory[0].room_title,"Public lounge");
    assert.equal(ownHistory.length,2);
    assert.ok(ownHistory.some(row=>row.room_title==="Private room title"));
  }finally{db.close()}
});

test("inactive watch sessions are finalized after ten minutes without any fresh account heartbeat",()=>{
  const db=createDb();
  try{
    const before=db.prepare("SELECT ended_at FROM watch_sessions WHERE id='watch-stale'").get();
    assert.equal(before.ended_at,null);
    db.prepare(staleFinalizeSql).run("friend-stale","friend-stale");
    const after=db.prepare("SELECT ended_at,duration_seconds FROM watch_sessions WHERE id='watch-stale'").get();
    assert.ok(after.ended_at);
    assert.ok(after.duration_seconds>=600);
    const active=db.prepare("SELECT ended_at FROM watch_sessions WHERE id='watch-active'").get();
    assert.equal(active.ended_at,null);
  }finally{db.close()}
});

test("room detail reload starts a new watch session after stale sessions are finalized",()=>{
  const start=api.indexOf('if (!action && request.method === "GET")');
  const end=api.indexOf('if (action === "join" && request.method === "POST")',start);
  assert.ok(start>=0&&end>start);
  const route=api.slice(start,end);
  assert.match(route,/await finalizeStaleWatchSessions\(env\.DB,user\.id\)/);
  assert.ok(route.includes("await ensureActiveWatchSession(env.DB,roomId,user.id,room.video_id)"));
  assert.ok(api.includes("const ENSURE_ACTIVE_WATCH_SESSION_SQL = `")&&api.includes("WHERE NOT EXISTS("));
  assert.ok(route.indexOf("if (!membership)")<route.indexOf("ensureActiveWatchSession"));
});

test("history and statistics endpoints finalize stale sessions before aggregation",()=>{
  const historyStart=api.indexOf('if (path === "/api/history" && request.method === "GET")');
  const historyEnd=api.indexOf('if (path === "/api/stats" && request.method === "GET")',historyStart);
  const statsEnd=api.indexOf('return fail("Endpoint tidak ditemukan.",404)',historyEnd);
  const historyRoute=api.slice(historyStart,historyEnd);
  const statsRoute=api.slice(historyEnd,statsEnd);
  assert.match(historyRoute,/await finalizeStaleWatchSessions\(env\.DB,user\.id\)/);
  assert.match(statsRoute,/await finalizeStaleWatchSessions\(env\.DB,user\.id\)/);
});

test("profile endpoints use visibility-aware search and exclude private rooms from shared history",()=>{
  const profileStart=api.indexOf('const profilePrefix = "/api/profiles/";');
  const profileEnd=api.indexOf('if (path === "/api/profile" && request.method === "PATCH")',profileStart);
  const profileRoute=api.slice(profileStart,profileEnd);
  assert.match(profileRoute,/PROFILE_HISTORY_STATS_SQL/);
  assert.match(profileRoute,/PROFILE_HISTORY_SQL/);
  assert.match(profileRoute,/isOwnProfile\?1:0/);
  const searchStart=api.indexOf('if (path === "/api/users/search" && request.method === "GET")');
  const searchEnd=api.indexOf('if (path === "/api/friends" && request.method === "GET")',searchStart);
  assert.match(api.slice(searchStart,searchEnd),/FRIEND_TAG_SEARCH_SQL/);
  assert.match(tagSearchSql,/p\.profile_visibility='public'/);
  assert.match(tagSearchSql,/FROM friendships f WHERE f\.user_id=\? AND f\.friend_id=p\.user_id/);
});

test("room session creation is idempotent under repeated detail and join requests",()=>{
  const db=createDb();
  try{
    const ensureMatch=api.match(/const ENSURE_ACTIVE_WATCH_SESSION_SQL = \`([\s\S]*?)\`;/);
    assert.ok(ensureMatch);
    const ensureSql=ensureMatch[1];
    db.prepare(ensureSql).run("new-watch-1","room-active","friend-a","public00001","room-active","friend-a");
    db.prepare(ensureSql).run("new-watch-2","room-active","friend-a","public00001","room-active","friend-a");
    const active=db.prepare("SELECT COUNT(*) AS n FROM watch_sessions WHERE room_id='room-active' AND user_id='friend-a' AND ended_at IS NULL").get();
    assert.equal(active.n,1);
  }finally{db.close()}
});

test("room chat keeps the draft until the server accepts and prevents duplicate submits",()=>{
  const start=web.indexOf("async function sendRoom(e)");
  const end=web.indexOf("async function roomMessages()",start);
  assert.ok(start>=0&&end>start);
  const route=web.slice(start,end);
  assert.match(route,/if\(!body\|\|!S\.room\|\|send\?\.disabled\)return/);
  assert.match(route,/send\.disabled=true/);
  assert.match(route,/await api\("\/rooms\/"\+S\.room\.id\+"\/messages"/);
  assert.ok(route.indexOf("await api(")<route.indexOf("input.value.trim()===body"));
  assert.match(route,/finally\{/);
  assert.match(route,/send\?\.isConnected/);
});

test("public room membership upsert emits one join transition and is idempotent",()=>{
  const db=createDb();
  try{
    const match=api.match(/const PUBLIC_ROOM_MEMBERSHIP_UPSERT_SQL = \`([\s\S]*?)\`;/);
    assert.ok(match);
    const upsert=db.prepare(match[1]);
    const first=upsert.run("room-active","stranger");
    const duplicate=upsert.run("room-active","stranger");
    assert.equal(first.changes,1);
    assert.equal(duplicate.changes,0);
    db.prepare("UPDATE room_members SET left_at=CURRENT_TIMESTAMP WHERE room_id='room-active' AND user_id='stranger'").run();
    const rejoin=upsert.run("room-active","stranger");
    assert.equal(rejoin.changes,1);
    const active=db.prepare("SELECT COUNT(*) AS n FROM room_members WHERE room_id='room-active' AND user_id='stranger' AND left_at IS NULL").get();
    assert.equal(active.n,1);
    const start=api.indexOf('if (!action && request.method === "GET")');
    const end=api.indexOf('if (action === "join" && request.method === "POST")',start);
    const route=api.slice(start,end);
    assert.ok(route.includes("if(newlyJoined){"));
    assert.ok(route.includes("room_events(room_id,user_id,event_type,payload)")&&route.includes("member.joined"));
    assert.ok(route.includes('notifyRoom(env,roomId,"member.joined"'));
  }finally{db.close()}
});
