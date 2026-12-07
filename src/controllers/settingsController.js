import Settings from "../models/Settings.js";
import { geocodePostalCode } from "../utils/geocode.js";
import { quoteDelivery } from "../utils/delivery.js";
import { ApiError, asyncHandler } from "../utils/asyncHandler.js";

const publicDelivery = (d) => ({
  shopLabel: d.shopLabel,
  shopPostalCode: d.shopPostalCode,
  shopLat: d.shopLat,
  shopLng: d.shopLng,
  freeRadiusKm: d.freeRadiusKm,
  tiers: [...d.tiers].sort((a, b) => a.upToKm - b.upToKm).map(({ upToKm, fee }) => ({ upToKm, fee })),
  beyondFee: d.beyondFee,
  freeAboveAmount: d.freeAboveAmount,
});

export const getDeliverySettings = asyncHandler(async (_req, res) => {
  const s = await Settings.getMain();
  res.json(publicDelivery(s.delivery));
});

export const updateDeliverySettings = asyncHandler(async (req, res) => {
  const s = await Settings.getMain();
  const d = s.delivery;
  const b = req.body || {};
  const num = (v, name) => {
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) throw new ApiError(400, `${name} must be a positive number`);
    return Math.round(n * 100) / 100;
  };

  if (b.freeRadiusKm !== undefined) d.freeRadiusKm = num(b.freeRadiusKm, "Free delivery radius");
  if (b.beyondFee !== undefined) d.beyondFee = num(b.beyondFee, "Beyond charge");
  if (b.freeAboveAmount !== undefined) d.freeAboveAmount = num(b.freeAboveAmount, "Free-above amount");
  if (b.shopLabel !== undefined) d.shopLabel = String(b.shopLabel).slice(0, 60);
  if (b.tiers !== undefined) {
    if (!Array.isArray(b.tiers)) throw new ApiError(400, "Tiers must be a list");
    const tiers = b.tiers.map((t) => ({ upToKm: num(t.upToKm, "Distance"), fee: num(t.fee, "Charge") })).sort((x, y) => x.upToKm - y.upToKm);
    tiers.forEach((t, i) => {
      if (t.upToKm <= d.freeRadiusKm) throw new ApiError(400, `Each band must end beyond the free radius (${d.freeRadiusKm} km)`);
      if (i && t.upToKm === tiers[i - 1].upToKm) throw new ApiError(400, "Two bands have the same distance");
    });
    d.tiers = tiers;
  }
  if (b.shopPostalCode !== undefined && b.shopPostalCode !== d.shopPostalCode) {
    const place = await geocodePostalCode(b.shopPostalCode);
    if (!place) throw new ApiError(400, "Couldn’t locate the shop postal code – check it and try again");
    d.shopPostalCode = b.shopPostalCode;
    d.shopLat = place.lat;
    d.shopLng = place.lng;
  }
  s.markModified("delivery");
  await s.save();
  res.json(publicDelivery(s.delivery));
});

// GET /api/delivery/quote?postalCode=310123&subtotal=95
export const deliveryQuote = asyncHandler(async (req, res) => {
  const postalCode = String(req.query.postalCode || "").trim();
  if (!/^\d{6}$/.test(postalCode)) throw new ApiError(400, "Enter a 6-digit Singapore postal code");
  const subtotal = Math.max(0, Number(req.query.subtotal) || 0);
  res.json(await quoteDelivery(postalCode, subtotal));
});
