-- STALLCRUZ auth schema fix
-- Registration and login require a nullable password hash column.
-- Existing accounts remain valid but cannot use password login until a password is set.

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS password_hash text;
