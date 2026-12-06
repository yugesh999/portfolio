import { Router } from "express";
import { 
    getProjects, 
    getProject, 
    addProject,
    editProject
} from "../controllers/projects.controller.js";

const router = Router();

router.get("/", getProjects);
router.get("/:id", getProject);
router.post("/", addProject);
router.patch("/:id", editProject);

export default router;