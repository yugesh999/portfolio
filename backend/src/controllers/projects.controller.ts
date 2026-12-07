import { Request, Response } from "express";
import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} from "../services/projects.service.js";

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
    return res.status(400).json({
      success: false,
      message: "Title and description are required",
    });
  }

  // validation for urls
  if (
    (image_url !== null && image_url !== undefined && typeof image_url !== "string") ||
    (github_url !== null && github_url !== undefined && typeof github_url !== "string") ||
    (live_url !== null && live_url !== undefined && typeof live_url !== "string")
  ) {
    return res.status(400).json({
      success: false,
      message: "Optional project fields must be strings or null",
    });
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
    return res.status(400).json({
      success: false,
      message: "Invalid project ID",
    });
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
    return res.status(400).json({
      success: false,
      message: "At least one field must be provided",
    });
  }

  // when fiels are defined validating the fields
  if (
    (title !== undefined &&
      (typeof title !== "string" || !title.trim())) ||
    (description !== undefined &&
      (typeof description !== "string" || !description.trim()))
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and description must be non-empty strings",
    });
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
    return res.status(400).json({
      success: false,
      message: "Optional project fields must be strings or null",
    });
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
    return res.status(404).json({
      success: false,
      message: "Project not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: project,
  });
};

export const removeProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid project ID",
    });
  }

  const project = await deleteProject(id);

  if (!project) {
    return res.status(404).json({
      success: false,
      message: "Project not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: project,
  });
};
