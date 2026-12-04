import app from "./app.js";
import "./config/initDatabase.js";

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});