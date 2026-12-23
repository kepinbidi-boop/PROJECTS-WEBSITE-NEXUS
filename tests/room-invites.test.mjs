import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const schema = readFileSync(resolve(root, "apps/api/migrations/0001_initial.sql"), "utf8");
const throttleMigration = readFileSync(resolve(root, "apps/api/migrations/0002_auth_rate_limits.sql"), "utf8");
const migration = readFileSync(resolve(root, "apps/api/migrations/0003_live_presence_room_invites.sql"), "utf8");
const apiSource = readFileSync(resolve(root, "apps/api/src/index.js"), "utf8");
const web = readFileSync(resolve(root, "apps/web/index.html"), "utf8");

function database() {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys=ON;");
  db.exec(schema);
  db.exec(throttleMigration);
  db.exec(migration);
  return db;
}

function addUser(db, id, presence = "online") {
  db.prepare("INSERT INTO users(id,email,password_salt,password_hash) VALUES(?,?,?,?)").run(id, id + "@example.invalid", "salt", "hash");
  db.prepare("INSERT INTO profiles(user_id,username,friend_tag,display_name,presence) VALUES(?,?,?,?,?)").run(id, id, id + "#1234", id, presence);
}

function friendPresence(db, userId) {
  return db.prepare(`
    SELECT p.user_id,
      CASE WHEN p.presence='offline' THEN 'offline'
           WHEN EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=p.user_id
             AND unixepoch(s.expires_at)>unixepoch('now')
             AND s.last_seen_at>=datetime('now','-120 seconds')) THEN p.presence
           ELSE 'offline' END AS presence,
      CASE WHEN p.presence='online' AND EXISTS(SELECT 1 FROM sessions s WHERE s.user_id=p.user_id
             AND unixepoch(s.expires_at)>unixepoch('now')
             AND s.last_seen_at>=datetime('now','-120 seconds')) THEN 1 ELSE 0 END AS is_online
    FROM friendships f JOIN profiles p ON p.user_id=f.friend_id WHERE f.user_id=?
  `).get(userId);
}

test("migration adds per-session heartbeat and room invite inbox/outbox indexes", () => {
  const db = database();
  try {
    const sessionColumns = db.prepare("PRAGMA table_info(sessions)").all().map(row => row.name);
    assert.ok(sessionColumns.includes("last_seen_at"));
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(row => row.name);
    assert.ok(tables.includes("room_invites"));
    const indexes = db.prepare("SELECT name FROM sqlite_master WHERE type='index'").all().map(row => row.name);
    assert.ok(indexes.includes("idx_sessions_user_seen"));
    assert.ok(indexes.includes("idx_room_invites_inbox"));
    assert.ok(indexes.includes("idx_room_invites_outbox"));
  } finally { db.close(); }
});

test("friend presence is online only while at least one unexpired session has a fresh heartbeat", () => {
  const db = database();
  try {
    addUser(db, "host");
    addUser(db, "friend");
    db.prepare("INSERT INTO friendships(user_id,friend_id) VALUES('host','friend')").run();
    db.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at,last_seen_at) VALUES('s1','friend','hash1',datetime('now','+1 day'),CURRENT_TIMESTAMP)").run();

    assert.equal(friendPresence(db, "host").presence, "online");
    assert.equal(friendPresence(db, "host").is_online, 1);

    db.prepare("UPDATE sessions SET last_seen_at=datetime('now','-3 minutes') WHERE id='s1'").run();
    assert.equal(friendPresence(db, "host").presence, "offline");
    assert.equal(friendPresence(db, "host").is_online, 0);
  } finally { db.close(); }
});

test("manual away/offline presence is respected even while a session heartbeat is fresh", () => {
  const db = database();
  try {
    addUser(db, "host");
    addUser(db, "friend", "away");
    db.prepare("INSERT INTO friendships(user_id,friend_id) VALUES('host','friend')").run();
    db.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at,last_seen_at) VALUES('s1','friend','hash1',datetime('now','+1 day'),CURRENT_TIMESTAMP)").run();

    assert.equal(friendPresence(db, "host").presence, "away");
    assert.equal(friendPresence(db, "host").is_online, 0);
    db.prepare("UPDATE profiles SET presence='offline' WHERE user_id='friend'").run();
    assert.equal(friendPresence(db, "host").presence, "offline");
  } finally { db.close(); }
});

test("heartbeat updates only the authenticated user's unexpired session", () => {
  const db = database();
  try {
    addUser(db, "friend");
    db.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at,last_seen_at) VALUES('s1','friend','hash1',datetime('now','+1 day'),datetime('now','-5 minutes'))").run();
    const fresh = db.prepare("UPDATE sessions SET last_seen_at=CURRENT_TIMESTAMP WHERE token_hash=? AND user_id=? AND unixepoch(expires_at)>unixepoch('now')").run("hash1", "friend");
    assert.equal(fresh.changes, 1);
    const wrongUser = db.prepare("UPDATE sessions SET last_seen_at=CURRENT_TIMESTAMP WHERE token_hash=? AND user_id=? AND unixepoch(expires_at)>unixepoch('now')").run("hash1", "someone-else");
    assert.equal(wrongUser.changes, 0);
  } finally { db.close(); }
});

test("room invites can be pending, accepted, declined, expired or cancelled", () => {
  const db = database();
  try {
    addUser(db, "host");
    addUser(db, "guest");
    db.prepare("INSERT INTO rooms(id,title,owner_id,visibility,video_id,video_url) VALUES('room-1','Private watch','host','private','abcdefghijk','https://youtu.be/abcdefghijk')").run();

    db.prepare("INSERT INTO room_invites(id,room_id,inviter_id,invitee_id,expires_at) VALUES('invite-1','room-1','host','guest',datetime('now','+2 minutes'))").run();
    assert.equal(db.prepare("SELECT status FROM room_invites WHERE id='invite-1'").get().status, "pending");

    db.prepare("UPDATE room_invites SET status='accepted',responded_at=CURRENT_TIMESTAMP WHERE id='invite-1' AND status='pending'").run();
    assert.equal(db.prepare("SELECT status FROM room_invites WHERE id='invite-1'").get().status, "accepted");

    db.prepare("INSERT INTO room_invites(id,room_id,inviter_id,invitee_id,expires_at) VALUES('invite-2','room-1','host','guest',datetime('now','+2 minutes'))").run();
    db.prepare("UPDATE room_invites SET status='declined',responded_at=CURRENT_TIMESTAMP WHERE id='invite-2'").run();
    assert.equal(db.prepare("SELECT status FROM room_invites WHERE id='invite-2'").get().status, "declined");

    db.prepare("INSERT INTO room_invites(id,room_id,inviter_id,invitee_id,expires_at) VALUES('invite-3','room-1','host','guest',datetime('now','-1 second'))").run();
    db.prepare("UPDATE room_invites SET status='expired' WHERE id='invite-3' AND expires_at<=CURRENT_TIMESTAMP").run();
    assert.equal(db.prepare("SELECT status FROM room_invites WHERE id='invite-3'").get().status, "expired");
  } finally { db.close(); }
});

test("any current room member can invite only their own online friends; responses remain recipient-only", () => {
  assert.match(apiSource, /if \(path === "\/api\/room-invites" && request\.method === "POST"\)/);
  assert.match(apiSource, /if \(!\(await roomMember\(env,roomId,user\.id\)\)\) return fail\("Hanya peserta room yang dapat mengundang teman\.",403\)/);
  assert.doesNotMatch(apiSource, /room\.owner_id!==user\.id \|\| !\(await roomMember/);
  assert.match(apiSource, /isFriend\(env,user\.id,inviteeId\)/);
  assert.match(apiSource, /online\.presence!=="online" \|\| !online\.active_session/);
  assert.match(apiSource, /i\.invitee_id=\? AND i\.status='pending'/);
  assert.match(apiSource, /expires_at>CURRENT_TIMESTAMP/);
  assert.match(apiSource, /room_members\(room_id,user_id,role\)/);
  assert.match(apiSource, /if \(!\(await roomMember\(env,roomId,user\.id\)\)\) return fail\("Hanya peserta room yang dapat melihat undangan yang dikirimnya\.",403\)/);
  assert.match(apiSource, /WHERE i\.room_id=\? AND i\.inviter_id=\?/);
});

test("presence heartbeat runs continuously and invitation choices are shown in-app", () => {
  assert.match(web, /presenceHeartbeat\(\)/);
  assert.ok(web.includes("S.presenceTimer=setInterval(()=>presenceHeartbeat().catch(()=>{}),20000"));
  assert.match(web, /setInterval\(pollRoomInvites,3000\)/);
  assert.match(web, /renderIncomingRoomInvite/);
  assert.match(web, /Terima & masuk/);
  assert.match(web, /Tolak/);
  assert.match(web, /openRoomInviteDialog/);
  assert.match(web, /Undang teman online/);
});

test("developer support credit links to the provided YouTube channel", () => {
  assert.match(web, /https:\/\/www\.youtube\.com\/@narevvsky/);
  assert.match(web, /Dukung developer/);
});

test("room invite action is visible to participants; room close remains host-only", () => {
  const room = web.slice(web.indexOf("function renderRoom(r)"), web.indexOf("function player(videoId)"));
  assert.match(room, /id="inviteFriends"[^>]*>＋ Undang teman/);
  assert.match(room, /host\?'<button id="closeRoom"/);
  assert.ok(room.includes("host?") && room.includes("id=\"closeRoom\"") && room.includes("id=\"leave\""));
});

test("room action buttons wrap cleanly on narrow screens",()=>{
  const room=web.slice(web.indexOf("function renderRoom(r)"),web.indexOf("function player(videoId)"));
  assert.match(room,/class="room-actions"/);
  assert.match(html,/\.room-actions\{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap;min-width:0\}/);
  assert.match(html,/\.room-actions\{width:100%;justify-content:flex-start\}/);
});
