import { Router } from "express";
import { getProjects, getProject, addProject } from "../controllers/projects.controller.js";

const router = Router();

router.get("/", getProjects);
router.get("/:id", getProject);
router.post("/", addProject)

export default router;