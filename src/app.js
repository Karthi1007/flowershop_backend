import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import routes from "./routes/index.js";
import { notFound, errorHandler } from "./middleware/error.js";

const app = express();

const origins = (process.env.CLIENT_URL || "http://localhost:3000").split(",").map((s) => s.trim());

app.set("trust proxy", 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: origins, credentials: true }));
app.use(express.json({ limit: "1mb" }));
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

// Basic abuse protection on write endpoints that the public can reach
const writeLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 60, standardHeaders: true, legacyHeaders: false });
app.use(["/api/auth", "/api/orders", "/api/enquiries"], (req, res, next) =>
  req.method === "GET" ? next() : writeLimiter(req, res, next)
);

app.use("/uploads", express.static("uploads", { maxAge: "30d" }));
app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
