-- Profile customization: persistent MLBB-inspired avatar frame.
-- Avatar and banner uploads are compressed to WebP in the browser and stored
-- in the existing avatar_url / cover_url TEXT columns as bounded data URLs.
ALTER TABLE profiles ADD COLUMN avatar_frame TEXT NOT NULL DEFAULT 'classic';
