import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ApiError, asyncHandler } from "../utils/asyncHandler.js";

export const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const readToken = (req) => {
  const h = req.headers.authorization || "";
  return h.startsWith("Bearer ") ? h.slice(7) : null;
};

export const protect = asyncHandler(async (req, _res, next) => {
  const token = readToken(req);
  if (!token) throw new ApiError(401, "Please log in to continue");
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new ApiError(401, "Session expired, please log in again");
  }
  const user = await User.findById(payload.id);
  if (!user) throw new ApiError(401, "Account no longer exists");
  req.user = user;
  next();
});

/** Attaches req.user when a valid token is present, never blocks. */
export const optionalAuth = asyncHandler(async (req, _res, next) => {
  const token = readToken(req);
  if (token) {
    try {
      const { id } = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(id);
    } catch {
      /* ignore */
    }
  }
  next();
});

export const adminOnly = (req, _res, next) => {
  if (req.user?.role !== "admin") return next(new ApiError(403, "Admin access only"));
  next();
};
