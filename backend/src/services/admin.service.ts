import db from "../config/database.js";
import bcrypt from "bcryptjs";

export const loginAdmin = async (email: string, password: string) => {
  const result = await db.query(
    "SELECT * FROM admins WHERE email = $1",
    [email]
  );

  if (result.rows.length === 0) {
    return null;
  }

  const admin = result.rows[0];

  const isPasswordValid = await bcrypt.compare(
    password,
    admin.password_hash
  );

  if (!isPasswordValid) {
    return null;
  }

  return {
    id: admin.id,
    email: admin.email
  };
};

export const getAdminById = async (adminId: number) => {
  const result = await db.query(
    "SELECT id, email FROM admins WHERE id = $1",
    [adminId]
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
};
