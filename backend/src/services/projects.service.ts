import db from "../config/database.js";

// GET all projects
export const getAllProjects = async () => {
  const result = await db.query("SELECT * FROM projects ORDER BY created_at DESC");

  return result.rows;
};

// GET project by Id
export const getProjectById = async (id: number) => {
  const result = await db.query(
    "SELECT * FROM projects WHERE id = $1",
    [id]
  );

  return result.rows[0] ?? null;
};

// ADD new project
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

// UPDATE existing project details
export const updateProject = async (
  id: number,
  title?: string,
  description?: string,
  image_url?: string | null,
  github_url?: string | null,
  live_url?: string | null
) => {
  const result = await db.query(
    `UPDATE projects
   SET
     title = CASE WHEN $2 THEN $3 ELSE title END,
     description = CASE WHEN $4 THEN $5 ELSE description END,
     image_url = CASE WHEN $6 THEN $7 ELSE image_url END,
     github_url = CASE WHEN $8 THEN $9 ELSE github_url END,
     live_url = CASE WHEN $10 THEN $11 ELSE live_url END
   WHERE id = $1
   RETURNING *`,
    [
      id,
      title !== undefined, title,
      description !== undefined, description,
      image_url !== undefined, image_url,
      github_url !== undefined, github_url,
      live_url !== undefined, live_url,
    ]
  );

  return result.rows[0] ?? null;
};

export const deleteProject = async (id: number) => {
  const result = await db.query(
    "DELETE FROM projects WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0] ?? null;
}