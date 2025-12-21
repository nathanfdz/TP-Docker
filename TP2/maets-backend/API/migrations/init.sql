-- Enable uuid generation extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";


-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);


-- Games table (catalog)
CREATE TABLE IF NOT EXISTS games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);


-- User library (many-to-many)
CREATE TABLE IF NOT EXISTS user_games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  added_at TIMESTAMP DEFAULT now(),
  meta JSONB,
  CONSTRAINT uq_user_game UNIQUE(user_id, game_id)
);

-- Optional indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_games_user_id ON user_games(user_id);
CREATE INDEX IF NOT EXISTS idx_user_games_game_id ON user_games(game_id);


-- Users
INSERT INTO users (email, password_hash, name) VALUES
('user1@example.com', 'hashed_pw1', 'Alice'),
('user2@example.com', 'hashed_pw2', 'Bob')
ON CONFLICT (email) DO NOTHING;

-- Games
INSERT INTO games (slug, title, short_description) VALUES
('zelda-breath', 'Zelda: Breath of the Wild', 'Action adventure open-world'),
('mario-odyssey', 'Mario Odyssey', '3D platformer')
ON CONFLICT (slug) DO NOTHING;

-- User library (example)
INSERT INTO user_games (user_id, game_id, meta)
SELECT u.id, g.id, '{"difficulty":"normal"}'::jsonb
FROM users u, games g
WHERE u.email='user1@example.com' AND g.slug='zelda-breath'
ON CONFLICT (user_id, game_id) DO NOTHING;