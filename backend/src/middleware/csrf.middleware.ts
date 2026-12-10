
import type { Request, Response, NextFunction } from "express";

export const verifyCsrf = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const frontendUrl = process.env.FRONTEND_URL;
  const origin = req.get("origin");

  if (!frontendUrl) {
    return res.status(500).json({
      success: false,
      message: "FRONTEND_URL is not configured",
    });
  }

  if (!origin || origin !== frontendUrl) {
    return res.status(403).json({
      success: false,
      message: "Invalid request origin",
    });
  }

  next();
};
