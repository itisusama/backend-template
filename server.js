import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/index.js";


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection

// Routes
app.use("/api", router)

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Server is running fine!");
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));