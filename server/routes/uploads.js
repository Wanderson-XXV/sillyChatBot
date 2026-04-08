import crypto from "node:crypto";
import path from "node:path";
import { Router } from "express";
import multer from "multer";
import { prisma } from "../lib/prisma.js";

const uploadDirectory = path.resolve(process.cwd(), "uploads");

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDirectory);
  },
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname);
    cb(null, `${Date.now()}-${crypto.randomUUID()}${extension}`);
  },
});

const upload = multer({ storage });
const router = Router();

router.post("/", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Nenhum arquivo enviado." });
  }

  const savedUpload = await prisma.upload.create({
    data: {
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      fileName: req.file.filename,
      filePath: `/uploads/${req.file.filename}`,
      size: req.file.size,
      npcId: req.body.npcId || null,
    },
  });

  res.status(201).json({ upload: savedUpload });
});

export default router;
