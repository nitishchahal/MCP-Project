const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const { DATA_DIR } = require('../config');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(path.join(DATA_DIR, 'mcp_project.db'));
db.pragma('journal_mode = WAL');

db.exec(`
CREATE TABLE IF NOT EXISTS workspaces (
  token TEXT PRIMARY KEY, name TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS invoices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ws TEXT NOT NULL, public_id TEXT UNIQUE NOT NULL, number TEXT NOT NULL,
  client_name TEXT NOT NULL, client_email TEXT DEFAULT '',
  currency TEXT DEFAULT 'USD', items TEXT NOT NULL, tax_rate REAL DEFAULT 0,
  notes TEXT DEFAULT '', pay_instructions TEXT DEFAULT '',
  issue_date TEXT NOT NULL, due_date TEXT NOT NULL,
  status TEXT DEFAULT 'open',          -- open | claimed | paid | void
  views INTEGER DEFAULT 0, last_viewed TEXT, claim_ref TEXT, paid_at TEXT,
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_inv_ws ON invoices(ws);
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT, invoice_id INTEGER NOT NULL,
  type TEXT NOT NULL, detail TEXT DEFAULT '', at TEXT NOT NULL
);
`);

module.exports = db;
