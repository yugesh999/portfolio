import { getAllProjects } from "../services/projects.service.js";
import { Request, Response } from "express";

export const getProjects = async (req: Request, res: Response) => {
  const projects = await getAllProjects();

  res.status(200).json({
    success: true,
    data: projects,
  });
};
