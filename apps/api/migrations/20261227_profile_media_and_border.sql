-- Applied on 2026-12-27 to watch-together-db.
-- Profile frame preference and compact gallery uploads stored as optimized BLOBs.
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
