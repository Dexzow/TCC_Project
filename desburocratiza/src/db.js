
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

const dataDir = path.join(__dirname, "..", "data");

fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(
  path.join(dataDir, "desburocratiza.sqlite")
);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    name TEXT NOT NULL,

    email TEXT NOT NULL UNIQUE COLLATE NOCASE,

    password_hash TEXT NOT NULL,

    password_salt TEXT NOT NULL,

    verified INTEGER NOT NULL DEFAULT 0,

    verify_token TEXT,

    verify_expires INTEGER,

    created_at INTEGER NOT NULL,

    avatar TEXT
  );

  CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    user_id INTEGER NOT NULL,

    game_key TEXT NOT NULL,

    score INTEGER NOT NULL DEFAULT 0,

    completed_at INTEGER NOT NULL,

    FOREIGN KEY (user_id)
      REFERENCES users(id)
      ON DELETE CASCADE,

    UNIQUE (user_id, game_key)
  );

  CREATE INDEX IF NOT EXISTS idx_users_email
  ON users(email);

  CREATE INDEX IF NOT EXISTS idx_progress_user
  ON progress(user_id);
`);

module.exports = db;
