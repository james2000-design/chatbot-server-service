import { Schema, model } from "mongoose";

const MessageSchema = new Schema(
  {
    role: {
      type: String,
      enum: ["user", "ai"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    personality: {
      type: String,
      enum: ["encouragement_seeker", "creative_explorer", "goal_finisher"],
      required: true,
    },
    usageDays: {
      type: Number,
      required: true,
    },
    lifestyle: {
      steps: Number,
      exerciseMinutes: Number,
      sleepHours: Number,
    },
  },
  { timestamps: true }
);

export default model("Message", MessageSchema);
