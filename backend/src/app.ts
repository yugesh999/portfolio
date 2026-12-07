import express from "express";
import healthRoutes from "./routes/health.routes.js";
import { logger } from "./middleware/logger.middleware.js";
import projectsRoutes from "./routes/projects.routes.js";
import contactRoutes from "./routes/contact.routes.js"

const app = express();

app.use(express.json());
app.use(logger);

// Register API routes
app.use("/api", healthRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/contact-messages", contactRoutes);

export default app;