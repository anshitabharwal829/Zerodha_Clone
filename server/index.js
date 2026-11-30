const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const market = require("./market");
const { app, processTick } = require("./app");
const { seedIfEmpty } = require("./seed");

const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/zerodha_clone";
const TICK_MS = 2000;

// Serve the production build, if there is one.
const dist = path.join(__dirname, "../client/dist");
app.use(express.static(dist));
app.use((req, res) => res.sendFile(path.join(dist, "index.html")));

async function main() {
  await mongoose.connect(MONGO_URL, { serverSelectionTimeoutMS: 15000 });
  await seedIfEmpty();
  setInterval(() => {
    market.tick();
    processTick().catch((err) => console.error("tick failed:", err.message));
  }, TICK_MS);
  app.listen(PORT, "127.0.0.1", () => console.log(`API on http://localhost:${PORT}`));
}

main().catch((err) => {
  console.error("Failed to start:", err.message);
  process.exit(1);
});
