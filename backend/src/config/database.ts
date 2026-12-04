import Database from "better-sqlite3";
import path from "node:path";

const dbPath = path.join(process.cwd(), "data", "portfolio.db");

const db: Database.Database = new Database(dbPath);

db.pragma("foreign_keys = ON");

export default db;