import { getAllProjects } from "../services/projects.service.js";
import { getProjectById } from "../services/projects.service.js";
import { Request, Response } from "express";

export const getProjects = async (req: Request, res: Response) => {
  const projects = await getAllProjects();

  res.status(200).json({
    success: true,
    data: projects,
  });
};

export const getProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid project ID",
    });
  }

  const project = await getProjectById(id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: "Project not found",
    });
  }

  res.status(200).json({
    success: true,
    data: project,
  });
};