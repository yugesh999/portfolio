
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import db from "./database.js";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const schemaPath = path.resolve(
  currentDirectory,
  "../../database/schema.sql"
);

const schema = fs.readFileSync(schemaPath, "utf-8");

export const initializeDatabase = async () => {
  await db.query(schema);
  console.log("Database initialized successfully!");
};
