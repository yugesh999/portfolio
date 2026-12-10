import express from "express";
import healthRoutes from "./routes/health.routes.js";
import projectsRoutes from "./routes/projects.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { logger } from "./middleware/logger.middleware.js";
import {
  notFoundHandler,
  globalErrorHandler,
} from "./middleware/error.middleware.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

const FRONTEND_URL = process.env.FRONTEND_URL;

if (!FRONTEND_URL) {
  throw new Error("FRONTEND_URL is not defined in environment variables");
}

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

app.use(cookieParser());

app.use(express.json());
app.use(logger);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      withCredentials: true,
    },
  })
);

// Register API routes
app.use("/api", healthRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/contact-messages", contactRoutes);
app.use("/api/admin", adminRoutes);

// Handle unknown routes
app.use(notFoundHandler);

// Handle application errors
app.use(globalErrorHandler);


export default app;