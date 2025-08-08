// backend/app.js
import express from "express";
import dotenv from "dotenv";
import activityRoutes from "./routes/activityRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();

// Enable CORS for all origins (or specify allowed origins if needed)
app.use(cors());

// Middleware
app.use(express.json());

app.use("/uploads", express.static("uploads"));

// API Routes
app.use("/", activityRoutes);

app.get("/", (req, res) => {
  res.send("🚀 API is running and connected to MongoDB Atlas");
});

export default app;
