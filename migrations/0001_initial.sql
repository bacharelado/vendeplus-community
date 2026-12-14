PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS sellers (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL CHECK(length(trim(display_name)) BETWEEN 2 AND 80),
  whatsapp TEXT NOT NULL CHECK(length(whatsapp) BETWEEN 10 AND 15),
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','suspended')),
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY REFERENCES sellers(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'seller' CHECK(role IN ('seller','admin')),
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS seller_profiles (
  seller_id TEXT PRIMARY KEY REFERENCES sellers(id) ON DELETE CASCADE,
  slug TEXT UNIQUE COLLATE NOCASE,
  bio TEXT NOT NULL DEFAULT '' CHECK(length(bio) <= 600),
  avatar_url TEXT,
  cover_url TEXT,
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  CHECK(slug IS NULL OR (length(slug) BETWEEN 3 AND 40 AND slug NOT GLOB '*[^a-z0-9-]*'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS listings (
  id TEXT PRIMARY KEY,
  seller_id TEXT NOT NULL REFERENCES sellers(id) ON DELETE RESTRICT,
  title TEXT NOT NULL CHECK(length(trim(title)) BETWEEN 5 AND 90),
  description TEXT NOT NULL CHECK(length(trim(description)) BETWEEN 10 AND 2000),
  price_cents INTEGER CHECK(price_cents IS NULL OR (typeof(price_cents) = 'integer' AND price_cents > 0 AND price_cents <= 100000000)),
  category TEXT NOT NULL CHECK(category IN ('Alimentação','Moda','Eletrônicos','Casa','Beleza','Serviços','Veículos','Imóveis','Outros')),
  condition TEXT NOT NULL CHECK(condition IN ('Novo','Usado','Não aplicável')),
  neighborhood TEXT NOT NULL CHECK(length(trim(neighborhood)) BETWEEN 2 AND 80),
  image_url TEXT CHECK(image_url IS NULL OR image_url LIKE 'https://%'),
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','published','paused','sold','rejected','removed')),
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  CHECK(price_cents IS NOT NULL OR category = 'Serviços')
);

CREATE TABLE IF NOT EXISTS listing_requests (
  seller_id TEXT NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
  request_id TEXT NOT NULL,
  listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY (seller_id, request_id)
);

CREATE TABLE IF NOT EXISTS listing_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  actor_id TEXT REFERENCES accounts(id) ON DELETE SET NULL,
  event TEXT NOT NULL CHECK(event IN ('created','edited','published','paused','marked_sold','removed','rejected','restored')),
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  listing_id TEXT NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  reporter_hash TEXT NOT NULL,
  reason TEXT NOT NULL CHECK(reason IN ('spam','fraud','prohibited','misleading','other')),
  details TEXT NOT NULL DEFAULT '' CHECK(length(details) <= 500),
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewed','dismissed','actioned')),
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  resolved_at INTEGER,
  resolved_by TEXT REFERENCES accounts(id) ON DELETE SET NULL,
  UNIQUE(listing_id, reporter_hash)
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL CHECK(attempts > 0),
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_listings_catalog ON listings(status, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_listings_seller ON listings(seller_id, status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_listings_category ON listings(category, status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_account ON sessions(account_id);
CREATE INDEX IF NOT EXISTS idx_reports_queue ON reports(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_listing_events_listing ON listing_events(listing_id, created_at DESC);
