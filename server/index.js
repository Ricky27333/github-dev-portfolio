import mongoose from "mongoose";
import { createApp } from "./app.js";
import { seedDatabase } from "./seed.js";

const PORT = Number(process.env.PORT || 5000);
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/github_dev_portfolio";

async function start() {
  await mongoose.connect(MONGO_URI);
  await seedDatabase();
  const app = createApp();
  app.listen(PORT, "127.0.0.1", () => {
    console.log(`GitHub Dev Profile MERN server listening on http://127.0.0.1:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start GitHub Dev Profile server:", err);
  process.exit(1);
});
