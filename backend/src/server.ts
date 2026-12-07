import "dotenv/config";
import app from "./app.js";
import { initializeDatabase } from "./config/initDatabase.js";

const PORT = 5000;

const startServer = async () => {
  try {
    // Initialize the database before starting Express
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  }
};

startServer();
