import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "apps/web/index.html"), "utf8");

function section(start, end) {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from + start.length);
  assert.notEqual(from, -1, `Missing source section: ${start}`);
  assert.notEqual(to, -1, `Missing end marker: ${end}`);
  return html.slice(from, to);
}

test("late playback events advance the target by server event age", () => {
  const sync = section("function sync(", "function stopRoom(");
  assert.match(sync, /createdAt/);
  assert.match(sync, /Date\.parse/);
  assert.match(sync, /state===\"playing\"/);
  assert.match(sync, /elapsed/);

  const polling = section("function pollRoom()", "function sync(");
  assert.match(polling, /sync\(JSON\.parse\(x\.payload\|\|\\"\{\}\\\"\),x\.created_at\)/);
});

test("new viewers use the room playback update timestamp for initial sync", () => {
  const ready = section("onReady:()=>{", "onStateChange:e=>");
  assert.match(ready, /playbackUpdatedAt/);
});

test("stale YouTube API callbacks are ignored after room teardown", () => {
  const player = section("function player(videoId)", "async function sendRoom");
  assert.match(player, /playerLoadId/);
  assert.match(player, /loadId/);
  assert.match(player, /loadId!==S\.playerLoadId/);
  assert.match(player, /playerTimer/);

  const teardown = section("function stopRoom()", "async function leaveRoom");
  assert.match(teardown, /playerLoadId/);
  assert.match(teardown, /clearTimeout\(S\.playerTimer\)/);
});
