import { Router } from "express";
import { 
    getProjects, 
    getProject, 
    addProject,
    editProject,
    removeProject
} from "../controllers/projects.controller.js";

const router = Router();

router.get("/", getProjects);
router.get("/:id", getProject);
router.post("/", addProject);
router.patch("/:id", editProject);
router.delete("/:id", removeProject);

export default router;