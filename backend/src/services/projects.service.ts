import db from "../config/database.js";

export const getAllProjects = async () => {
  const result = await db.query("SELECT * FROM projects ORDER BY created_at DESC");

  return result.rows;
};