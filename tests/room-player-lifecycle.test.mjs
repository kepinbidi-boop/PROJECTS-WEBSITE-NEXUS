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

test("room polling does not destroy the freshly created YouTube player", () => {
  const poll = section("function pollRoom(initialCursor=null)", "function sync(");
  assert.doesNotMatch(poll, /\bstopRoom\s*\(/);
  assert.match(poll, /clearInterval\(S\.poll\)/);
  assert.match(poll, /clearInterval\(S\.memberPoll\)/);
});

test("joining a replacement room tears down the previous player before rendering", () => {
  const join = section("async function joinRoom(", "function renderRoom(");
  const roomFetch = join.indexOf('api("/rooms/"+id)');
  const teardown = join.indexOf("stopRoom()");
  const render = join.indexOf("renderRoom(S.room)");
  assert.ok(roomFetch >= 0, "Room details must be fetched");
  assert.ok(teardown > roomFetch, "Previous room should remain intact until the new room loads");
  assert.ok(render > teardown, "Previous player must be destroyed before creating the next player");
});
