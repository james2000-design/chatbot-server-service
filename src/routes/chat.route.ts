import { Router, Request, Response } from "express";
import Message from "../models/Message";
import { isUnsafeMessage } from "../utils/safetyFilter";
import { composePrompt } from "../utils/promptComposer";
import { getAIResponse } from "../services/openai.service";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const { message, user } = req.body;

    if (!message || !user) {
      return res.status(400).json({ error: "Missing message or user" });
    }

    if (isUnsafeMessage(message)) {
      return res.json({
        reply:
          "I can’t help with medical or injury-related advice. Please consult a certified healthcare professional.",
      });
    }

    await Message.create({
      role: "user",
      content: message,
      personality: user.personality,
      usageDays: user.usageDays,
      lifestyle: user.lifestyle,
    });

    const prompt = composePrompt(user, message);
    const reply = await getAIResponse(prompt);

    await Message.create({
      role: "ai",
      content: reply,
      personality: user.personality,
      usageDays: user.usageDays,
      lifestyle: user.lifestyle,
    });

    return res.json({ reply });
  } catch (err) {
    console.error("Chat error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
