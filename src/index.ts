import "dotenv/config";
import express from "express";
import cors from "cors";

import chatRouter from "./routes/chat.route";
import connectDB from "./db/mongo";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/chat", chatRouter);

const PORT = 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
