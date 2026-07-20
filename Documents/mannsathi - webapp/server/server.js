// ===============================
// IMPORTS
// ===============================
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

// ===============================
// CONFIG
// ===============================
dotenv.config();

const app = express();
const PORT = 3000;

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// GEMINI SETUP (CORRECT)
// ===============================
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash"
});

// ===============================
// CHAT ROUTE
// ===============================
app.post("/chat", async (req, res) => {
  try {
    const { message, companionName } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const prompt = `
You are ${companionName || "Sathi"}, a warm, emotionally supportive companion.
Your job is to listen, comfort, and gently guide the user.
Use Hinglish naturally when appropriate.
Never judge. Be kind. Be calm.

User says:
"${message}"
`;

    const result = await model.generateContent(prompt);
    const reply = result.response.text();

    res.json({ reply });

  } catch (error) {
    console.error("AI ERROR:", error);
    res.status(500).json({
      error: "AI failed",
      details: error.message
    });
  }
});

// ===============================
// HEALTH CHECK
// ===============================
app.get("/", (req, res) => {
  res.send("MannSathi AI Server is running 🌱");
});

// ===============================
// START SERVER
// ===============================
app.listen(PORT, () => {
  console.log(`✅ MannSathi server running at http://localhost:${PORT}`);
});
