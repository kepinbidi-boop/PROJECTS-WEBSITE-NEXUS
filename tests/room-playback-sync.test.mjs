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
  const estimate = section("function playbackTargetSeconds(", "function sync(");
  assert.match(estimate, /createdAt/);
  assert.match(estimate, /Date\.parse/);
  assert.match(estimate, /state!==\"playing\"/);
  assert.match(estimate, /Date\.now/);

  const sync = section("function sync(", "function stopRoom(");
  assert.match(sync, /playbackTargetSeconds/);

  const eventHandler = section("function applyRoomEvent(", "async function pollRoomEvents(");
  assert.match(eventHandler, /playback\.changed/);
  assert.match(eventHandler, /sync\(payload,createdAt\)/);
  assert.match(eventHandler, /event\.createdAt\|\|event\.created_at/);

  const polling = section("async function pollRoomEvents()", "function setRoomPollInterval(");
  assert.match(polling, /\/events\?after=/);
  assert.match(polling, /applyRoomEvent\(event\)/);
  assert.match(polling, /S\.cursor=Math\.max/);
});

test("playback target adds elapsed time only while the host is playing", () => {
  const estimateSource = section("function playbackTargetSeconds(", "function sync(");
  class FixedDate extends Date {
    static now() { return Date.parse("2026-12-23T12:00:10.000Z"); }
  }
  const estimate = new Function("Date", `${estimateSource}; return playbackTargetSeconds;`)(FixedDate);

  assert.equal(estimate(32, "playing", "2026-12-23 12:00:00"), 42);
  assert.equal(estimate(32, "paused", "2026-12-23 12:00:00"), 32);
  assert.equal(estimate(32, "playing", "2026-12-23 12:00:20"), 32);
});

test("new viewers use the room playback update timestamp for initial sync", () => {
  const ready = section("onReady:()=>{", "onStateChange:e=>");
  assert.match(ready, /playbackUpdatedAt/);
});

test("stale YouTube API callbacks are ignored after room teardown", () => {
  const player = section("function player(videoId)", "async function sendRoom");
  assert.match(player, /playerLoadId/);
  assert.match(player, /loadId/);
  assert.match(player, /isCurrent/);
  assert.match(player, /if\(!isCurrent\(\)\)return/);
  assert.match(player, /playerTimer/);

  const teardown = section("function stopRoom()", "async function leaveRoom");
  assert.match(teardown, /playerLoadId/);
  assert.match(teardown, /clearTimeout\(S\.playerTimer\)/);
});
