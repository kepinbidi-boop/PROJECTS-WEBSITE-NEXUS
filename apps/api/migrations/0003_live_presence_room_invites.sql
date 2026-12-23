-- Live presence and in-app room invitations. Additive only; existing accounts, rooms and messages remain intact.
ALTER TABLE sessions ADD COLUMN last_seen_at TEXT;

CREATE INDEX IF NOT EXISTS idx_sessions_user_seen
  ON sessions(user_id,last_seen_at,expires_at);

CREATE TABLE IF NOT EXISTS room_invites (
  id TEXT PRIMARY KEY,
  room_id TEXT NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  inviter_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  invitee_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK(status IN ('pending','accepted','declined','expired','cancelled')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL,
  responded_at TEXT,
  CHECK(inviter_id <> invitee_id)
);

CREATE INDEX IF NOT EXISTS idx_room_invites_inbox
  ON room_invites(invitee_id,status,expires_at);

CREATE INDEX IF NOT EXISTS idx_room_invites_outbox
  ON room_invites(inviter_id,room_id,created_at);
