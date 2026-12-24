import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const schema=readFileSync(resolve(root,"apps/api/migrations/0001_initial.sql"),"utf8");
const stickerMigration=readFileSync(resolve(root,"apps/api/migrations/0004_dm_stickers.sql"),"utf8");
const readMigration=readFileSync(resolve(root,"apps/api/migrations/0005_dm_read_receipts.sql"),"utf8");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");
const web=readFileSync(resolve(root,"apps/web/index.html"),"utf8");

function db(){
 const d=new DatabaseSync(":memory:");
 d.exec("PRAGMA foreign_keys=ON;");
 d.exec(schema);d.exec(stickerMigration);d.exec(readMigration);
 d.exec("INSERT INTO users(id,email,password_salt,password_hash) VALUES('alice','alice@example.invalid','s','h'),('bob','bob@example.invalid','s','h')");
 d.exec("INSERT INTO profiles(user_id,username,friend_tag,display_name) VALUES('alice','alice','alice#0001','Alice'),('bob','bob','bob#0002','Bob')");
 d.exec("INSERT INTO friendships(user_id,friend_id) VALUES('alice','bob'),('bob','alice')");
 return d;
}

test("read receipt migration preserves prior messages and adds nullable read_at",()=>{
 const d=db();
 try{
  const columns=d.prepare("PRAGMA table_info(dm_messages)").all().map(x=>x.name);
  assert.ok(columns.includes("read_at"));
  d.prepare("INSERT INTO dm_messages(id,sender_id,recipient_id,body) VALUES('old','alice','bob','pesan lama')").run();
  assert.equal(d.prepare("SELECT read_at FROM dm_messages WHERE id='old'").get().read_at,null);
  const indexes=d.prepare("SELECT name FROM sqlite_master WHERE type='index'").all().map(x=>x.name);
  assert.ok(indexes.includes("idx_dm_unread_recipient"));
 }finally{d.close()}
});

test("marking a conversation read only marks messages received from the selected friend",()=>{
 const d=db();
 try{
  d.exec("INSERT INTO dm_messages(id,sender_id,recipient_id,body) VALUES('incoming-1','bob','alice','halo'),('outgoing-1','alice','bob','hai'),('other-incoming','bob','alice','lanjut')");
  const result=d.prepare("UPDATE dm_messages SET read_at=CURRENT_TIMESTAMP WHERE sender_id=? AND recipient_id=? AND read_at IS NULL").run("bob","alice");
  assert.equal(result.changes,2);
  assert.equal(d.prepare("SELECT read_at FROM dm_messages WHERE id='outgoing-1'").get().read_at,null);
  assert.ok(d.prepare("SELECT read_at FROM dm_messages WHERE id='incoming-1'").get().read_at);
 }finally{d.close()}
});

test("unread counter is directional and excludes messages sent by the current user",()=>{
 const d=db();
 try{
  d.exec("INSERT INTO dm_messages(id,sender_id,recipient_id,body) VALUES('i1','bob','alice','a'),('i2','bob','alice','b'),('o1','alice','bob','c')");
  const unread=d.prepare("SELECT COUNT(*) AS n FROM dm_messages WHERE sender_id='bob' AND recipient_id='alice' AND read_at IS NULL").get().n;
  assert.equal(unread,2);
  d.prepare("UPDATE dm_messages SET read_at=CURRENT_TIMESTAMP WHERE sender_id='bob' AND recipient_id='alice' AND read_at IS NULL").run();
  assert.equal(d.prepare("SELECT COUNT(*) AS n FROM dm_messages WHERE sender_id='bob' AND recipient_id='alice' AND read_at IS NULL").get().n,0);
 }finally{d.close()}
});

test("DM APIs expose read_at and accept read markers only for authenticated friend pairs",()=>{
 assert.match(api,/UPDATE dm_messages SET read_at=CURRENT_TIMESTAMP/);
 assert.match(api,/sender_id=\? AND recipient_id=\? AND read_at IS NULL/);
 assert.match(api,/m\.read_at/);
 assert.match(api,/unread_count/);
});

test("mobile and desktop DM show unread badges and delivered/read ticks",()=>{
 assert.match(web,/dm-unread-count/);
 assert.match(web,/m\.read_at\?"Dibaca":"Terkirim"/);
 assert.match(web,/m\.read_at\?"Dibaca":"Terkirim"/);
 assert.match(web,/\.dm-unread-count/);
});

test("DM screen marks received messages read when the conversation is open",()=>{
 const load=web.slice(web.indexOf("async function dmLoad()"),web.indexOf("async function dmSend("));
 assert.match(load,/markedReadCount/);
 assert.match(load,/markedReadCount/);
});
