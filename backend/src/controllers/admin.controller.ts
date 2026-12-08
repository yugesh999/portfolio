
import type { Request, Response } from "express";
import { generateToken } from "../utils/jwt.js";
import { loginAdmin } from "../services/admin.service.js";
import { AppError } from "../middleware/error.middleware.js";

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("Email and password are required", 400);
  }

  const admin = await loginAdmin(email, password);

  if (!admin) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken(admin.id);

  return res.status(200).json({
    success: true,
    message: "Login successful",
    token,
    admin
  });
};
