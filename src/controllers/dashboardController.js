import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Enquiry from "../models/Enquiry.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const stats = asyncHandler(async (_req, res) => {
  const since = new Date();
  since.setHours(0, 0, 0, 0);
  since.setDate(since.getDate() - 13);

  const notCancelled = { status: { $ne: "cancelled" } };

  const [revenueAgg, orderCount, pendingOrders, productCount, lowStock, customers, newEnquiries, daily, byStatus, topProducts, recentOrders] =
    await Promise.all([
      Order.aggregate([{ $match: notCancelled }, { $group: { _id: null, total: { $sum: "$total" } } }]),
      Order.countDocuments(),
      Order.countDocuments({ status: { $in: ["pending", "confirmed", "preparing"] } }),
      Product.countDocuments({ isActive: true }),
      Product.find({ stock: { $lte: 5 } }).select("name stock slug").limit(10).lean(),
      User.countDocuments({ role: "customer" }),
      Enquiry.countDocuments({ status: "new" }),
      Order.aggregate([
        { $match: { ...notCancelled, createdAt: { $gte: since } } },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "Asia/Singapore" } },
            revenue: { $sum: "$total" },
            orders: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Order.aggregate([
        { $match: notCancelled },
        { $unwind: "$items" },
        { $group: { _id: "$items.name", qty: { $sum: "$items.quantity" }, revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } } } },
        { $sort: { qty: -1 } },
        { $limit: 5 },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(6).lean(),
    ]);

  // Fill missing days so the chart is continuous
  const map = Object.fromEntries(daily.map((d) => [d._id, d]));
  const series = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(since);
    d.setDate(since.getDate() + i);
    const key = d.toLocaleDateString("en-CA", { timeZone: "Asia/Singapore" });
    series.push({ date: key, revenue: map[key]?.revenue || 0, orders: map[key]?.orders || 0 });
  }

  res.json({
    revenue: revenueAgg[0]?.total || 0,
    orderCount,
    pendingOrders,
    productCount,
    customers,
    newEnquiries,
    lowStock,
    series,
    byStatus,
    topProducts,
    recentOrders,
  });
});
