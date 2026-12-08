
import { Request, Response } from "express";
import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} from "../services/projects.service.js";
import { AppError } from "../middleware/error.middleware.js";
import {
  validateRequiredString,
  validateOptionalString,
  validatePositiveInteger
} from "../utils/validation.js";

export const getProjects = async (req: Request, res: Response) => {
  const projects = await getAllProjects();

  return res.status(200).json({
    success: true,
    data: projects,
  });
};

export const getProject = async (req: Request, res: Response) => {
  const id = validatePositiveInteger(req.params.id, "project ID");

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
  const validatedTitle = validateRequiredString(title, "Title");
  const validatedDescription = validateRequiredString(description, "Description");

  // validation for urls
  const validatedImageUrl = validateOptionalString(image_url, "Image URL");
  const validatedGithubUrl = validateOptionalString(github_url, "GitHub URL");
  const validatedLiveUrl = validateOptionalString(live_url, "Live URL");

  const project = await createProject(
    validatedTitle,
    validatedDescription,
    validatedImageUrl ?? null,
    validatedGithubUrl ?? null,
    validatedLiveUrl ?? null
  );

  return res.status(201).json({
    success: true,
    data: project,
  });
};

export const editProject = async (req: Request, res: Response) => {
  const id = validatePositiveInteger(req.params.id, "project ID");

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

  // when fields are defined validating the fields
  const validatedTitle =
    title === undefined ? undefined : validateRequiredString(title, "Title");

  const validatedDescription =
    description === undefined
      ? undefined
      : validateRequiredString(description, "Description");

  // urls fields defined or not
  const validatedImageUrl = validateOptionalString(image_url, "Image URL");
  const validatedGithubUrl = validateOptionalString(github_url, "GitHub URL");
  const validatedLiveUrl = validateOptionalString(live_url, "Live URL");

  const project = await updateProject(
    id,
    validatedTitle,
    validatedDescription,
    validatedImageUrl,
    validatedGithubUrl,
    validatedLiveUrl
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
  const id = validatePositiveInteger(req.params.id, "project ID");

  const project = await deleteProject(id);

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  return res.status(200).json({
    success: true,
    data: project,
  });
};
