import Product from "../models/Product.js";
import Category from "../models/Category.js";
import { ApiError, asyncHandler } from "../utils/asyncHandler.js";

const FIELDS = [
  "name", "category", "shortDescription", "description", "price", "mrp", "images", "flowers", "occasions",
  "color", "size", "stock", "isFeatured", "isBestSeller", "isActive", "rating", "reviewCount",
  "metaTitle", "metaDescription", "keywords",
];
const pick = (b) => Object.fromEntries(FIELDS.filter((f) => b[f] !== undefined).map((f) => [f, b[f]]));
const escapeRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/products?category=slug&q=rose&occasion=Wedding&featured=true&sort=price_asc&page=1&limit=12
export const listProducts = asyncHandler(async (req, res) => {
  const { category, q, occasion, flower, featured, bestseller, sort, all } = req.query;
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 12));

  const filter = all === "true" && req.user?.role === "admin" ? {} : { isActive: true };
  if (category) {
    const cat = await Category.findOne({ slug: category });
    if (!cat) return res.json({ items: [], total: 0, page, pages: 0 });
    filter.category = cat._id;
  }
  if (q) {
    const rx = new RegExp(escapeRx(String(q)), "i");
    filter.$or = [{ name: rx }, { flowers: rx }, { occasions: rx }, { shortDescription: rx }];
  }
  if (occasion) filter.occasions = new RegExp(`^${escapeRx(String(occasion))}$`, "i");
  if (flower) filter.flowers = new RegExp(`^${escapeRx(String(flower))}$`, "i");
  if (featured === "true") filter.isFeatured = true;
  if (bestseller === "true") filter.isBestSeller = true;

  const sorts = {
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating: { rating: -1 },
    newest: { createdAt: -1 },
  };
  const [items, total] = await Promise.all([
    Product.find(filter)
      .populate("category", "name slug")
      .sort(sorts[sort] || { isFeatured: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true }).populate("category", "name slug").lean();
  if (!product) throw new ApiError(404, "Product not found");
  const related = await Product.find({ category: product.category._id, _id: { $ne: product._id }, isActive: true })
    .limit(4)
    .populate("category", "name slug")
    .lean();
  res.json({ product, related });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).lean();
  if (!product) throw new ApiError(404, "Product not found");
  res.json(product);
});

export const productSlugs = asyncHandler(async (_req, res) => {
  res.json(await Product.find({ isActive: true }).select("slug updatedAt -_id").lean());
});

export const createProduct = asyncHandler(async (req, res) => {
  res.status(201).json(await Product.create(pick(req.body)));
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, "Product not found");
  Object.assign(product, pick(req.body));
  res.json(await product.save());
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const p = await Product.findByIdAndDelete(req.params.id);
  if (!p) throw new ApiError(404, "Product not found");
  res.json({ ok: true });
});
