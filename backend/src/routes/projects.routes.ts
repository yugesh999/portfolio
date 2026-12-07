import { Router } from "express";
import { authenticateAdmin } from "../middleware/auth.middleware.js";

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
router.post("/", authenticateAdmin, addProject);
router.patch("/:id", authenticateAdmin, editProject);
router.delete("/:id", authenticateAdmin, removeProject);

export default router;