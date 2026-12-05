import Category from "../models/Category.js";
import Product from "../models/Product.js";
import { ApiError, asyncHandler } from "../utils/asyncHandler.js";

const pick = (b) => {
  const fields = ["name", "slug", "tagline", "description", "image", "metaTitle", "metaDescription", "keywords", "order", "isActive"];
  return Object.fromEntries(fields.filter((f) => b[f] !== undefined).map((f) => [f, b[f]]));
};

export const listCategories = asyncHandler(async (req, res) => {
  const filter = req.query.all === "true" ? {} : { isActive: true };
  const categories = await Category.find(filter).sort({ order: 1, name: 1 }).lean();
  const counts = await Product.aggregate([{ $match: { isActive: true } }, { $group: { _id: "$category", n: { $sum: 1 } } }]);
  const map = Object.fromEntries(counts.map((c) => [String(c._id), c.n]));
  res.json(categories.map((c) => ({ ...c, productCount: map[String(c._id)] || 0 })));
});

export const getCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug, isActive: true });
  if (!category) throw new ApiError(404, "Category not found");
  res.json(category);
});

export const createCategory = asyncHandler(async (req, res) => {
  res.status(201).json(await Category.create(pick(req.body)));
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) throw new ApiError(404, "Category not found");
  Object.assign(category, pick(req.body));
  res.json(await category.save());
});

export const deleteCategory = asyncHandler(async (req, res) => {
  const inUse = await Product.countDocuments({ category: req.params.id });
  if (inUse) throw new ApiError(400, `Category has ${inUse} product(s). Move or delete them first.`);
  await Category.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});
