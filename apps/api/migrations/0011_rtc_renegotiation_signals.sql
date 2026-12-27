-- Allow a room member to ask the designated SDP offerer to renegotiate media direction.
-- Preserve pending signals while replacing the table's constrained signal_type definition.
CREATE TABLE room_rtc_signals_next (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,
  from_user_id TEXT NOT NULL,
  to_user_id TEXT NOT NULL,
  signal_type TEXT NOT NULL CHECK(signal_type IN ('description','candidate','renegotiate')),
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL DEFAULT (datetime('now','+2 minutes'))
);

INSERT INTO room_rtc_signals_next(id,room_id,from_user_id,to_user_id,signal_type,payload,created_at,expires_at)
SELECT id,room_id,from_user_id,to_user_id,signal_type,payload,created_at,expires_at
FROM room_rtc_signals;

DROP TABLE room_rtc_signals;
ALTER TABLE room_rtc_signals_next RENAME TO room_rtc_signals;

CREATE INDEX IF NOT EXISTS idx_room_rtc_signals_recipient
  ON room_rtc_signals(room_id,to_user_id,id,expires_at);
CREATE INDEX IF NOT EXISTS idx_room_rtc_signals_expiry
  ON room_rtc_signals(expires_at);
