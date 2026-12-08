import { Request, Response } from "express";
import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} from "../services/projects.service.js";
import { AppError } from "../middleware/error.middleware.js";

export const getProjects = async (req: Request, res: Response) => {
  const projects = await getAllProjects();

  return res.status(200).json({
    success: true,
    data: projects,
  });
};

export const getProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid project ID", 400);
  }

  const project = await getProjectById(id);

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: project,
  });
};

export const addProject = async (req: Request, res: Response) => {
  const { title, description, image_url, github_url, live_url } = req.body;

  // validation for title and description
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim()
  ) {
    throw new AppError("Title and description are required", 400);
  }

  // validation for urls
  if (
    (image_url !== null && image_url !== undefined && typeof image_url !== "string") ||
    (github_url !== null && github_url !== undefined && typeof github_url !== "string") ||
    (live_url !== null && live_url !== undefined && typeof live_url !== "string")
  ) {
    throw new AppError("Optional project fields must be strings or null", 400);
  }

  const project = await createProject(
    title,
    description,
    image_url,
    github_url,
    live_url
  );

  return res.status(201).json({
    success: true,
    data: project,
  });
};

export const editProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid project ID", 400);
  }

  const { title, description, image_url, github_url, live_url } = req.body;

  // checking if fields are undefined
  if (
    title === undefined &&
    description === undefined &&
    image_url === undefined &&
    github_url === undefined &&
    live_url === undefined
  ) {
    throw new AppError("At least one field must be provided", 400);
  }

  // when fiels are defined validating the fields
  if (
    (title !== undefined &&
      (typeof title !== "string" || !title.trim())) ||
    (description !== undefined &&
      (typeof description !== "string" || !description.trim()))
  ) {
    throw new AppError("Title and description must be non-empty strings", 400);
  }

  // urls fields defined or not 
  if (
    (image_url !== undefined &&
      image_url !== null &&
      typeof image_url !== "string") ||
    (github_url !== undefined &&
      github_url !== null &&
      typeof github_url !== "string") ||
    (live_url !== undefined &&
      live_url !== null &&
      typeof live_url !== "string")
  ) {
    throw new AppError("Optional project fields must be strings or null", 400);
  }

  const project = await updateProject(
    id,
    title,
    description,
    image_url,
    github_url,
    live_url
  );

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: project,
  });
};

export const removeProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid project ID", 400);
  }

  const project = await deleteProject(id);

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: project,
  });
};
