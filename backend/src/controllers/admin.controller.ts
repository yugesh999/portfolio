import type { Request, Response } from "express";
import { generateToken } from "../utils/jwt.js";
import { loginAdmin } from "../services/admin.service.js";

export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const admin = await loginAdmin(email, password);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = generateToken(admin.id);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      admin
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};
