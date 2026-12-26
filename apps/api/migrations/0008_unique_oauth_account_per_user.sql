-- A Watch Together account may link at most one Google identity.
CREATE UNIQUE INDEX IF NOT EXISTS idx_oauth_accounts_provider_user
  ON oauth_accounts(provider,user_id);
