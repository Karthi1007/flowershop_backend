import multer from "multer";
import path from "node:path";
import crypto from "node:crypto";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`);
  },
});

const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    allowed.has(file.mimetype) ? cb(null, true) : cb(new Error("Only JPG, PNG, WEBP or AVIF images are allowed")),
});
