-- Persist WebRTC SDP and ICE signaling as a durable fallback to ephemeral WebSocket messages.
-- Messages are room-scoped, authenticated by the API, addressed to one active member,
-- and expire after two minutes. The API purges expired rows during signaling writes.
CREATE TABLE IF NOT EXISTS room_rtc_signals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,
  from_user_id TEXT NOT NULL,
  to_user_id TEXT NOT NULL,
  signal_type TEXT NOT NULL CHECK(signal_type IN ('description','candidate')),
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL DEFAULT (datetime('now','+2 minutes'))
);
CREATE INDEX IF NOT EXISTS idx_room_rtc_signals_recipient
  ON room_rtc_signals(room_id,to_user_id,id,expires_at);
CREATE INDEX IF NOT EXISTS idx_room_rtc_signals_expiry
  ON room_rtc_signals(expires_at);
