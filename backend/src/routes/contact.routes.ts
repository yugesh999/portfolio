import { Router } from "express";
import { authenticateAdmin } from "../middleware/auth.middleware.js";
import {
    addContactMessage,
    getContacts,
    getContact,
    removeContact
} from "../controllers/contact.controller.js";
import { verifyCsrf } from "../middleware/csrf.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Contact Messages
 *   description: Contact messages submitted by website visitors
 */

/**
 * @swagger
 * /api/contact-messages:
 *   post:
 *     summary: Submit a contact message
 *     tags: [Contact Messages]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@example.com
 *               message:
 *                 type: string
 *                 example: Hello, I would like to work with you.
 *     responses:
 *       201:
 *         description: Contact message submitted successfully
 *       400:
 *         description: Invalid contact message data
 */
router.post("/", addContactMessage);

/**
 * @swagger
 * /api/contact-messages:
 *   get:
 *     summary: Get all contact messages
 *     tags: [Contact Messages]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Contact messages retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/", authenticateAdmin, getContacts);

/**
 * @swagger
 * /api/contact-messages/{id}:
 *   get:
 *     summary: Get a contact message by ID
 *     tags: [Contact Messages]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the contact message
 *     responses:
 *       200:
 *         description: Contact message retrieved successfully
 *       400:
 *         description: Invalid ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Contact message not found
 */
router.get("/:id", authenticateAdmin, getContact);

/**
 * @swagger
 * /api/contact-messages/{id}:
 *   delete:
 *     summary: Delete a contact message
 *     tags: [Contact Messages]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the contact message
 *     responses:
 *       200:
 *         description: Contact message deleted successfully
 *       400:
 *         description: Invalid ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Contact message not found
 */
router.delete("/:id", verifyCsrf, authenticateAdmin, removeContact);

export default router;
