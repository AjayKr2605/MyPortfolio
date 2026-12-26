import { Router } from "express";
import mongoose from "mongoose";
import Contact from "../models/Contact.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, subject = "", message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "Name, email, and message are required." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: "Contact storage is unavailable. Please email me directly." });
    }
    const contact = await Contact.create({ name, email, subject, message });
    return res.status(201).json({ message: "Thanks! Your message has been received.", id: contact._id });
  } catch (error) {
    console.error("Contact form error:", error);
    return res.status(500).json({ message: "Unable to send your message right now." });
  }
});

export default router;
