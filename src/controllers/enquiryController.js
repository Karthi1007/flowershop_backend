import Enquiry from "../models/Enquiry.js";
import { ApiError, asyncHandler } from "../utils/asyncHandler.js";

export const createEnquiry = asyncHandler(async (req, res) => {
  const { name, phone, email, eventType, eventDate, message } = req.body;
  res.status(201).json(await Enquiry.create({ name, phone, email, eventType, eventDate, message }));
});

export const listEnquiries = asyncHandler(async (_req, res) => {
  res.json(await Enquiry.find().sort({ createdAt: -1 }).limit(200).lean());
});

export const updateEnquiry = asyncHandler(async (req, res) => {
  const e = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { returnDocument: "after", runValidators: true });
  if (!e) throw new ApiError(404, "Enquiry not found");
  res.json(e);
});

export const deleteEnquiry = asyncHandler(async (req, res) => {
  await Enquiry.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});
