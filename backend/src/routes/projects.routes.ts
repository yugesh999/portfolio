import { Router } from "express";
import { 
    getProjects, 
    getProject, 
    addProject,
    editProject,
    removeProject
} from "../controllers/projects.controller.js";
import { authenticateAdmin } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", getProjects);
router.get("/:id", getProject);
router.post("/", authenticateAdmin, addProject);
router.patch("/:id", authenticateAdmin, editProject);
router.delete("/:id", authenticateAdmin, removeProject);

export default router;