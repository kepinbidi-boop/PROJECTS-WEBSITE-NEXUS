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
const reactionMigration=readFileSync(resolve(root,"apps/api/migrations/0006_dm_message_reactions.sql"),"utf8");
const api=readFileSync(resolve(root,"apps/api/src/index.js"),"utf8");
const web=readFileSync(resolve(root,"apps/web/index.html"),"utf8");

function db(){
  const d=new DatabaseSync(":memory:");
  d.exec("PRAGMA foreign_keys=ON;");
  d.exec(schema);d.exec(stickerMigration);d.exec(readMigration);d.exec(reactionMigration);
  d.exec("INSERT INTO users(id,email,password_salt,password_hash) VALUES('alice','alice@example.invalid','s','h'),('bob','bob@example.invalid','s','h')");
  d.exec("INSERT INTO profiles(user_id,username,friend_tag,display_name) VALUES('alice','alice','alice#0001','Alice'),('bob','bob','bob#0002','Bob')");
  d.exec("INSERT INTO friendships(user_id,friend_id) VALUES('alice','bob'),('bob','alice')");
  d.exec("INSERT INTO dm_messages(id,sender_id,recipient_id,body) VALUES('message-1','alice','bob','Nonton bareng malam ini'),('message-2','bob','alice','Siap, sampai nanti')");
  return d;
}

test("migration adds persistent reactions without altering existing messages",()=>{
  const d=db();
  try{
    const columns=d.prepare("PRAGMA table_info(dm_message_reactions)").all().map(x=>x.name);
    assert.deepEqual(columns,["message_id","user_id","emoji","created_at"]);
    d.prepare("INSERT INTO dm_message_reactions(message_id,user_id,emoji) VALUES('message-1','alice','👍')").run();
    d.prepare("INSERT INTO dm_message_reactions(message_id,user_id,emoji) VALUES('message-1','bob','👍')").run();
    assert.equal(d.prepare("SELECT COUNT(*) AS n FROM dm_message_reactions WHERE message_id='message-1' AND emoji='👍'").get().n,2);
    assert.throws(()=>d.prepare("INSERT INTO dm_message_reactions(message_id,user_id,emoji) VALUES('message-1','alice','🚀')").run(),/CHECK constraint failed/);
    assert.throws(()=>d.prepare("INSERT INTO dm_message_reactions(message_id,user_id,emoji) VALUES('message-1','alice','👍')").run(),/UNIQUE constraint failed/);
    assert.equal(d.prepare("SELECT COUNT(*) AS n FROM dm_messages").get().n,2);
  }finally{d.close()}
});

test("reaction aggregation returns counts and whether the current user reacted",()=>{
  const d=db();
  try{
    d.exec("INSERT INTO dm_message_reactions(message_id,user_id,emoji) VALUES('message-1','alice','❤️'),('message-1','bob','❤️'),('message-1','bob','😂')");
    const rows=d.prepare("SELECT emoji,COUNT(*) AS count,MAX(CASE WHEN user_id='alice' THEN 1 ELSE 0 END) AS reacted FROM dm_message_reactions WHERE message_id='message-1' GROUP BY emoji ORDER BY emoji").all();
    assert.deepEqual(rows.map(x=>({emoji:x.emoji,count:x.count,reacted:x.reacted===1})),[
      {emoji:"❤️",count:2,reacted:true},
      {emoji:"😂",count:1,reacted:false}
    ]);
  }finally{d.close()}
});

test("DM search is friendship-scoped, parameterized, bounded and treats wildcards literally",()=>{
  const start=api.indexOf('if (path === "/api/dm/search" && request.method === "GET")');
  const end=api.indexOf("const dmReactionMatch",start);
  assert.ok(start>=0&&end>start);
  const route=api.slice(start,end);
  assert.match(route,/query\.length < 2/);
  assert.match(route,/isFriend\(env,user\.id,peerId\)/);
  assert.match(route,/instr\(lower\(m\.body\),lower\(\?\)\) > 0/);
  assert.match(route,/m\.message_type='text'/);
  assert.match(route,/LIMIT 50/);
  assert.match(route,/\.bind\(user\.id,peerId,peerId,user\.id,query\)/);
  assert.doesNotMatch(route,/LIKE\s+['"]/i);
});

test("reaction endpoint restricts changes to one of the two message participants",()=>{
  const start=api.indexOf("const dmReactionMatch = path.match");
  const end=api.indexOf('if (path === "/api/dm" && request.method === "GET")',start);
  assert.ok(start>=0&&end>start);
  const route=api.slice(start,end);
  assert.match(route,/DM_REACTIONS\.includes\(emoji\)/);
  assert.match(route,/message\.sender_id !== user\.id && message\.recipient_id !== user\.id/);
  assert.match(route,/isFriend\(env,user\.id,peerId\)/);
  assert.match(route,/DELETE FROM dm_message_reactions/);
  assert.match(route,/INSERT OR IGNORE INTO dm_message_reactions/);
});

test("conversation API returns reaction aggregates and supports a centered history window",()=>{
  const start=api.indexOf('if (path === "/api/dm" && request.method === "GET")');
  const end=api.indexOf('if (path === "/api/dm" && request.method === "POST")',start);
  const route=api.slice(start,end);
  assert.match(route,/dm_message_reactions/);
  assert.match(route,/reactionsByMessage/);
  assert.match(route,/aroundId/);
  assert.match(route,/LIMIT 100 OFFSET \?/);
  assert.match(route,/markedReadCount/);
});

test("DM UI includes message search, selected-result navigation and reaction controls",()=>{
  assert.match(web,/id="dmMessageSearch"/);
  assert.match(web,/async function dmSearchSubmit\(/);
  assert.match(web,/\/dm\/search\?with=/);
  assert.match(web,/data-dm-search-result/);
  assert.match(web,/async function dmLoad\(\)/);
  assert.match(web,/dmFocusMessageId=button\.dataset\.dmSearchResult/);
  assert.match(web,/const aroundId=dmFocusMessageId/);
  assert.match(web,/!aroundId\)S\.dmPoll=setInterval\(dmLoad,3500\)/);
  assert.match(web,/data-reaction-toggle/);
  assert.match(web,/data-react-message/);
  assert.match(web,/DM_REACTIONS/);
  assert.match(web,/dm-search-hit/);
});

test("DM search history keeps polling its anchored message window",()=>{
  assert.match(web,/const aroundId=dmFocusMessageId/);
  assert.doesNotMatch(web,/const aroundId=dmFocusMessageId;\\s*dmFocusMessageId=""/);
  assert.match(web,/if\\(peerId===S\\.peer&&S\\.screen==="messages"\\)S\\.dmPoll=setInterval\\(dmLoad,3500\\)/);
  assert.doesNotMatch(web,/if\\(peerId===S\\.peer&&S\\.screen==="messages"&&!aroundId\\)S\\.dmPoll/);
});

test("Worker app HTML remains byte-identical to the editable web source",()=>{
  const firstLine=api.split("\n",1)[0];
  const match=firstLine.match(/^const APP_HTML = (.*);$/);
  assert.ok(match,"APP_HTML must be a JSON string on the first line");
  assert.equal(JSON.parse(match[1]),web);
});
