import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import {
  consumeAuthLimit,
  authLimitStatus,
  clearAuthLimit,
  checkDatabase
} from "../apps/api/src/index.js";

function createD1() {
  const db = new DatabaseSync(":memory:");
  db.exec(`
    CREATE TABLE auth_rate_limits (
      bucket_key TEXT PRIMARY KEY,
      attempts INTEGER NOT NULL CHECK (attempts >= 0),
      window_started_at INTEGER NOT NULL,
      blocked_until INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  return {
    prepare(sql) {
      const statement = db.prepare(sql);
      return {
        first(...params) { return statement.get(...params) ?? null; },
        run(...params) { return statement.run(...params); },
        bind(...params) {
          return {
            first() { return statement.get(...params) ?? null; },
            run() { return statement.run(...params); }
          };
        }
      };
    },
    close() { db.close(); }
  };
}

test("allows the configured attempts and blocks the next one", async () => {
  const db = createD1();
  try {
    const first = await consumeAuthLimit(db, "ip:user", 3, 60, 100);
    const second = await consumeAuthLimit(db, "ip:user", 3, 60, 101);
    const third = await consumeAuthLimit(db, "ip:user", 3, 60, 102);
    const fourth = await consumeAuthLimit(db, "ip:user", 3, 60, 103);

    assert.deepEqual([first.allowed, second.allowed, third.allowed], [true, true, true]);
    assert.equal(fourth.allowed, false);
    assert.equal(fourth.attempts, 4);
    assert.equal(fourth.retryAfterSeconds, 60);
  } finally { db.close(); }
});

test("does not extend a lockout when more requests arrive during the block", async () => {
  const db = createD1();
  try {
    await consumeAuthLimit(db, "ip:user", 1, 60, 100);
    const blocked = await consumeAuthLimit(db, "ip:user", 1, 60, 101);
    const later = await consumeAuthLimit(db, "ip:user", 1, 60, 120);

    assert.equal(blocked.allowed, false);
    assert.equal(later.allowed, false);
    assert.equal(later.retryAfterSeconds, 41);
    assert.equal(later.attempts, 2);
  } finally { db.close(); }
});

test("starts a fresh window after the lockout expires", async () => {
  const db = createD1();
  try {
    await consumeAuthLimit(db, "ip:user", 1, 60, 100);
    await consumeAuthLimit(db, "ip:user", 1, 60, 101);
    const restarted = await consumeAuthLimit(db, "ip:user", 1, 60, 161);

    assert.equal(restarted.allowed, true);
    assert.equal(restarted.attempts, 1);
    assert.equal(restarted.retryAfterSeconds, 0);
  } finally { db.close(); }
});

test("keeps independent buckets separate", async () => {
  const db = createD1();
  try {
    await consumeAuthLimit(db, "ip:user-a", 1, 60, 100);
    const blockedA = await consumeAuthLimit(db, "ip:user-a", 1, 60, 101);
    const allowedB = await consumeAuthLimit(db, "ip:user-b", 1, 60, 101);

    assert.equal(blockedA.allowed, false);
    assert.equal(allowedB.allowed, true);
  } finally { db.close(); }
});

test("reports and clears a rate-limit bucket", async () => {
  const db = createD1();
  try {
    await consumeAuthLimit(db, "ip:user", 1, 60, 100);
    await consumeAuthLimit(db, "ip:user", 1, 60, 101);
    assert.equal((await authLimitStatus(db, "ip:user", 102)).allowed, false);

    await clearAuthLimit(db, "ip:user");

    assert.equal((await authLimitStatus(db, "ip:user", 102)).allowed, true);
  } finally { db.close(); }
});

test("health database probe confirms a real SELECT and handles failures", async () => {
  const db = createD1();
  try {
    assert.equal(await checkDatabase(db), true);
  } finally { db.close(); }

  const unavailable = { prepare() { throw new Error("D1 unavailable"); } };
  assert.equal(await checkDatabase(unavailable), false);
});

test("numeric limit parameters remain correct when passed as text", async () => {
  const db = createD1();
  const textBoundDb = {
    prepare(sql) {
      const prepared = db.prepare(sql);
      return {
        bind(...values) {
          return prepared.bind(...values.map(value => typeof value === "number" ? String(value) : value));
        }
      };
    }
  };
  try {
    const first = await consumeAuthLimit(textBoundDb, "string-params", 1, 60, 100);
    const second = await consumeAuthLimit(textBoundDb, "string-params", 1, 60, 101);

    assert.equal(first.allowed, true);
    assert.equal(second.allowed, false);
    assert.equal(second.retryAfterSeconds, 60);
  } finally { db.close(); }
});
