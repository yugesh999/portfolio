import { Router } from "express";
import { adminLogin } from "../controllers/admin.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin authentication
 */

/**
 * @swagger
 * /api/admin/login:
 *   post:
 *     summary: Admin login
 *     tags: [Admin]
 *     description: Authenticate an administrator and receive a JWT token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: your-password
 *     responses:
 *       200:
 *         description: Login successful. Returns a JWT token.
 *       400:
 *         description: Email or password is missing or invalid.
 *       401:
 *         description: Invalid admin credentials.
 */
router.post("/login", adminLogin);

export default router;
