-- Persistent profile uploads and room voice signaling.
-- These objects are used by the Watch Together Worker. Profile images are
-- optimized in-browser and stored as bounded WebP BLOBs; RTC SDP/ICE messages
-- are recipient-scoped and expire automatically after two minutes.
ALTER TABLE profiles ADD COLUMN profile_border TEXT NOT NULL DEFAULT 'aurora';

CREATE TABLE IF NOT EXISTS profile_media (
  media_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK(media_type IN ('avatar','cover')),
  content_type TEXT NOT NULL CHECK(content_type IN ('image/webp','image/jpeg','image/png')),
  image_data BLOB NOT NULL,
  file_size INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id,media_type),
  FOREIGN KEY(user_id) REFERENCES profiles(user_id) ON DELETE CASCADE
);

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
