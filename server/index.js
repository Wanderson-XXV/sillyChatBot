import path from "node:path";
import cors from "cors";
import express from "express";
import generateRoutes from "./routes/generate.js";
import healthRoutes from "./routes/health.js";
import { initializeDatabase } from "./init-db.js";
import npcRoutes from "./routes/npcs.js";
import uploadRoutes from "./routes/uploads.js";
import { env } from "./lib/env.js";

const app = express();
const clientDist = path.resolve(process.cwd(), "dist");
const uploadsDir = path.resolve(process.cwd(), "uploads");

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(uploadsDir));

app.use("/api/health", healthRoutes);
app.use("/api/generate", generateRoutes);
app.use("/api/npcs", npcRoutes);
app.use("/api/uploads", uploadRoutes);

app.use(express.static(clientDist));

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(path.join(clientDist, "index.html"));
});

await initializeDatabase();

app.listen(env.port, () => {
  console.log(`NPC Forge rodando em http://localhost:${env.port}`);
});
