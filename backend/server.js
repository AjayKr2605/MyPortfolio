import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import contactRoutes from "./routes/contactRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Ajay portfolio API is running" });
});

app.use("/api/contact", contactRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("Connected to MongoDB");
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
      console.log("The API will continue running, but contact form storage needs MongoDB.");
    }
  } else {
    console.warn("MONGODB_URI is missing. Contact form storage is disabled.");
  }

  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}

start();
