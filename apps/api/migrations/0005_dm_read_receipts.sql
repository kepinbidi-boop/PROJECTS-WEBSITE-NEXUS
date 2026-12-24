-- Add read receipts to direct messages without rewriting or deleting existing chat history.
ALTER TABLE dm_messages ADD COLUMN read_at TEXT;

CREATE INDEX IF NOT EXISTS idx_dm_unread_recipient
  ON dm_messages(recipient_id,read_at,sender_id,created_at);
