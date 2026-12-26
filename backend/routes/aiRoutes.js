import { Router } from "express";
import { profile } from "../data/profile.js";

const router = Router();

router.post("/chat", async (req, res) => {
  const question = String(req.body?.message || "").trim();
  if (!question) return res.status(400).json({ message: "Please enter a question." });
  if (question.length > 1000) return res.status(400).json({ message: "Please keep your question under 1000 characters." });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.json({
      answer: "The AI assistant is not connected yet. The portfolio owner needs to add an API key to the backend .env file. You can still contact Ajay by email at " + profile.email + "."
    });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: `You are the portfolio assistant for ${profile.name}. Answer visitor questions using only this verified profile information. If something is not listed, say you don't have that information and suggest contacting Ajay. Do not invent experience, skills, availability, achievements, or project details. Be friendly and concise. Profile: ${JSON.stringify(profile)}`
          },
          { role: "user", content: question }
        ]
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("AI provider error:", data);
      return res.status(502).json({ message: "The AI assistant is temporarily unavailable. Please try again later." });
    }
    const answer = data.choices?.[0]?.message?.content?.trim();
    return res.json({ answer: answer || "Sorry, I couldn't generate a response." });
  } catch (error) {
    console.error("AI chat error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
});

export default router;
