// This module owns the database connection. It opens (or creates) a file
// on disk and guarantees the table we need exists before any route runs.
const Database = require("better-sqlite3");

// Opening a connection: if notes.db does not exist yet, SQLite creates it.
// Unlike the array, this file lives on DISK — outside the process's memory.
const db = new Database("notes.db");

// Ensure the schema. IF NOT EXISTS makes this safe to run on every startup:
// the first run creates the table; later runs see it already there and skip.
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id   INTEGER PRIMARY KEY AUTOINCREMENT,
    body TEXT NOT NULL
  )
`);

// Export the open connection for the rest of the app to use.
module.exports = db;
