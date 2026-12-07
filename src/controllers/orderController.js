import Order, { ORDER_STATUSES } from "../models/Order.js";
import Product from "../models/Product.js";
import { ApiError, asyncHandler } from "../utils/asyncHandler.js";
import { quoteDelivery } from "../utils/delivery.js";


// "+65 9123 4567" -> "91234567"
const sgPhone = (p) => String(p || "").replace(/\D/g, "").replace(/^65(?=\d{8}$)/, "").slice(-8);

// Public: prices are always recalculated on the server from the database.
export const createOrder = asyncHandler(async (req, res) => {
  const { customer, shippingAddress, items, deliveryDate, deliverySlot, giftMessage, notes } = req.body;
  if (!Array.isArray(items) || !items.length) throw new ApiError(400, "Your cart is empty");

  const ids = items.map((i) => i.productId);
  const products = await Product.find({ _id: { $in: ids }, isActive: true });
  const byId = new Map(products.map((p) => [String(p._id), p]));

  const lines = items.map((i) => {
    const p = byId.get(String(i.productId));
    if (!p) throw new ApiError(400, "One of the items is no longer available");
    const quantity = Math.max(1, Math.min(50, parseInt(i.quantity) || 1));
    if (p.stock < quantity) throw new ApiError(400, `Only ${p.stock} left of ${p.name}`);
    return { product: p._id, name: p.name, image: p.images?.[0], price: p.price, quantity };
  });

  const subtotal = Math.round(lines.reduce((s, l) => s + l.price * l.quantity, 0) * 100) / 100;
  // Delivery charge is always recalculated here from the postal code and the admin's distance rules
  const quote = await quoteDelivery(String(shippingAddress?.postalCode || "").trim(), subtotal);
  const deliveryFee = quote.fee;

  const order = await Order.create({
    user: req.user?._id,
    customer: { ...customer, phone: sgPhone(customer?.phone) },
    shippingAddress,
    items: lines,
    deliveryDate,
    deliverySlot,
    giftMessage,
    paymentMethod: "cod", // cash on delivery only for now
    notes,
    subtotal,
    deliveryFee,
    deliveryDistanceKm: quote.distanceKm,
    deliveryRule: quote.rule,
    deliveryLocation: quote.location || undefined,
    total: Math.round((subtotal + deliveryFee) * 100) / 100,
  });

  await Promise.all(lines.map((l) => Product.updateOne({ _id: l.product }, { $inc: { stock: -l.quantity } })));
  res.status(201).json(order);
});

// Public order tracking: needs order number AND the phone used.
export const trackOrder = asyncHandler(async (req, res) => {
  const { orderNumber, phone } = req.query;
  const order = await Order.findOne({ orderNumber: String(orderNumber || "").toUpperCase(), "customer.phone": sgPhone(phone) })
    .select("orderNumber status items total deliveryDate deliverySlot createdAt")
    .lean();
  if (!order) throw new ApiError(404, "No order found with those details");
  res.json(order);
});

export const myOrders = asyncHandler(async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).lean());
});

// Admin
export const listOrders = asyncHandler(async (req, res) => {
  const { status, q } = req.query;
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, parseInt(req.query.limit) || 20);
  const filter = {};
  if (status && ORDER_STATUSES.includes(status)) filter.status = status;
  if (q) {
    const rx = new RegExp(String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ orderNumber: rx }, { "customer.name": rx }, { "customer.phone": rx }];
  }
  const [items, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Order.countDocuments(filter),
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).lean();
  if (!order) throw new ApiError(404, "Order not found");
  res.json(order);
});

export const updateOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError(404, "Order not found");
  const { status, paymentStatus, notes } = req.body;
  if (status) {
    if (!ORDER_STATUSES.includes(status)) throw new ApiError(400, "Invalid status");
    // Return stock when an order is cancelled
    if (status === "cancelled" && order.status !== "cancelled") {
      await Promise.all(order.items.map((l) => Product.updateOne({ _id: l.product }, { $inc: { stock: l.quantity } })));
    }
    order.status = status;
  }
  if (paymentStatus) order.paymentStatus = paymentStatus;
  if (notes !== undefined) order.notes = notes;
  res.json(await order.save());
});
