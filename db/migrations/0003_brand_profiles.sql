CREATE TABLE IF NOT EXISTS brand_profiles (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  brand_name text NOT NULL DEFAULT '',
  niche text NOT NULL DEFAULT '',
  audience text NOT NULL DEFAULT '',
  tone text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (char_length(brand_name) <= 120),
  CHECK (char_length(niche) <= 180),
  CHECK (char_length(audience) <= 500),
  CHECK (char_length(tone) <= 500),
  CHECK (char_length(notes) <= 3000)
);
