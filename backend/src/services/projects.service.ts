import db from "../config/database.js";

export const getAllProjects = async () => {
  const result = await db.query("SELECT * FROM projects ORDER BY created_at DESC");

  return result.rows;
};

export const getProjectById = async (id: number) => {
  const result = await db.query(
  "SELECT * FROM projects WHERE id = $1",
  [id]
);

return result.rows[0] ?? null;
};