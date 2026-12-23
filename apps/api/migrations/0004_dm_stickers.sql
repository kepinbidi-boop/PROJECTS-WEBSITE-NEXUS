-- Add typed DM sticker support without rewriting existing text messages.
ALTER TABLE dm_messages ADD COLUMN message_type TEXT NOT NULL DEFAULT 'text'
  CHECK(message_type IN ('text','sticker'));
ALTER TABLE dm_messages ADD COLUMN sticker_id TEXT;
