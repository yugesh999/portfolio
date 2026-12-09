
import type { Request, Response } from "express";
import { generateToken } from "../utils/jwt.js";
import {
  loginAdmin,
  getAdminById
} from "../services/admin.service.js";
import { AppError } from "../middleware/error.middleware.js";
import { validateRequiredString } from "../utils/validation.js";

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const validatedEmail = validateRequiredString(email, "Email");
  const validatedPassword = validateRequiredString(password, "Password");

  const admin = await loginAdmin(validatedEmail, validatedPassword);

  if (!admin) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken(admin.id);

  res.cookie("admin_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    success: true,
    message: "Login successful",
    admin
  });
};

export const adminLogout = async (req: Request, res: Response) => {
  res.clearCookie("admin_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const adminMe = async (req: Request, res: Response) => {
  const adminId = res.locals.adminId;

  const admin = await getAdminById(adminId);

  if (!admin) {
    throw new AppError("Admin not found", 404);
  }

  return res.status(200).json({
    success: true,
    admin,
  });
};
