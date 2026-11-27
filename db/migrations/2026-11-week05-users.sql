-- Week 05: users who can sign in to the dashboard (owner-only: every user here can manage projects).
-- Passwords are never stored. password_hash holds a bcrypt hash created by scripts/create-owner.mjs.
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
