import { Router } from "express";
import { 
    addContactMessage, 
} from "../controllers/contact.controller.js";

const router = Router();

router.post("/", addContactMessage);

export default router;