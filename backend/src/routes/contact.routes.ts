import { Router } from "express";
import { authenticateAdmin } from "../middleware/auth.middleware.js";
import { 
    addContactMessage, 
    getContacts,
    getContact,
    removeContact
} from "../controllers/contact.controller.js";


const router = Router();

router.post("/", addContactMessage);
router.get("/", authenticateAdmin, getContacts);
router.get("/:id", authenticateAdmin, getContact);
router.delete("/:id", authenticateAdmin, removeContact);

export default router;