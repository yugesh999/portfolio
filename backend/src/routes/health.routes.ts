import { Router } from "express";
import { getHealth } from "../controllers/health.controller.js";

const router = Router();

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Check API health
 *     tags: [Health]
 *     description: Check whether the backend API is responding.
 *     responses:
 *       200:
 *         description: API is healthy and responding
 */
router.get("/health", getHealth);

export default router;
