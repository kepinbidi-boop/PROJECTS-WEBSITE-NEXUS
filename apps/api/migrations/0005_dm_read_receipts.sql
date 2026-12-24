-- Add read receipts to direct messages without rewriting or deleting existing chat history.
ALTER TABLE dm_messages ADD COLUMN read_at TEXT;

-- Messages created before read receipts existed are treated as historical/read.
UPDATE dm_messages SET read_at=created_at WHERE read_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_dm_unread_recipient
  ON dm_messages(recipient_id,read_at,sender_id,created_at);
