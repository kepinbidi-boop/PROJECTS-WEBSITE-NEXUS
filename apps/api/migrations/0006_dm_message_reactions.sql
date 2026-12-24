-- Additive private-message reactions. Existing accounts and messages are untouched.
CREATE TABLE IF NOT EXISTS dm_message_reactions (
  message_id TEXT NOT NULL REFERENCES dm_messages(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL CHECK (emoji IN ('👍','❤️','😂','🔥','😮','😢','🎉','👏')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (message_id,user_id,emoji)
);
CREATE INDEX IF NOT EXISTS idx_dm_reactions_message ON dm_message_reactions(message_id,emoji);
