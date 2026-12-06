import db from "../config/database.js";

// GET all projects
export const getAllProjects = async () => {
  const result = await db.query("SELECT * FROM projects ORDER BY created_at DESC");

  return result.rows;
};

// Get project by Id
export const getProjectById = async (id: number) => {
  const result = await db.query(
    "SELECT * FROM projects WHERE id = $1",
    [id]
  );

  return result.rows[0] ?? null;
};

export const createProject = async (
  title: string,
  description: string,
  image_url: string | null,
  github_url: string | null,
  live_url: string | null
) => {

  const result = await db.query(
    `INSERT INTO projects (title, description, image_url, github_url, live_url)
   VALUES ($1, $2, $3, $4, $5)
   RETURNING *`,
    [title, description, image_url, github_url, live_url]
  );

  return result.rows[0];
};