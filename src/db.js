const Database = require('better-sqlite3');
const db = new Database('books.db');

db.prepare(`
  CREATE TABLE IF NOT EXISTS books (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    isRead INTEGER DEFAULT 0,
    createdAt TEXT NOT NULL
  )
`).run();

module.exports = db;
