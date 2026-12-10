import { Router } from "express";
import {
  adminLogin,
  adminLogout,
  adminMe,
} from "../controllers/admin.controller.js";
import { verifyCsrf } from "../middleware/csrf.middleware.js";

import { authenticateAdmin } from "../middleware/auth.middleware.js";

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
 *     description: Authenticate an administrator and set an HttpOnly authentication cookie.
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
 *         description: Login successful. Sets the admin_token HttpOnly cookie.
 *       400:
 *         description: Email or password is missing or invalid.
 *       401:
 *         description: Invalid admin credentials.
 */
router.post("/login", adminLogin);

/**
 * @swagger
 * /api/admin/logout:
 *   post:
 *     summary: Admin logout
 *     tags: [Admin]
 *     description: Log out the administrator by clearing the authentication cookie.
 *     responses:
 *       200:
 *         description: Logout successful.
 *       500:
 *         description: Internal server error.
 */
router.post("/logout", verifyCsrf, authenticateAdmin, adminLogout);

/**
 * @swagger
 * /api/admin/me:
 *   get:
 *     summary: Get authenticated admin
 *     tags: [Admin]
 *     security:
 *       - cookieAuth: []
 *     description: Returns the currently authenticated administrator using the HttpOnly authentication cookie.
 *     responses:
 *       200:
 *         description: Admin information retrieved successfully.
 *       401:
 *         description: Authentication cookie is missing, invalid, or expired.
 *       404:
 *         description: Admin account not found.
 *       500:
 *         description: Internal server error.
 */
router.get("/me", authenticateAdmin, adminMe);

export default router;
