import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";
import { categories, products, describe } from "./data/seedData.js";

const fresh = process.argv.includes("--fresh");

await connectDB(process.env.MONGO_URI);

if (fresh) {
  await Promise.all([Category.deleteMany({}), Product.deleteMany({})]);
  console.log("• Cleared categories and products");
}

// Admin user
const email = process.env.ADMIN_EMAIL || "admin@petalsworld.in";
if (!(await User.exists({ email }))) {
  await User.create({ name: "Store Admin", email, password: process.env.ADMIN_PASSWORD || "Admin@123", role: "admin" });
  console.log(`• Admin created: ${email}`);
} else console.log(`• Admin already exists: ${email}`);

// Categories
const catMap = {};
for (const c of categories) {
  const doc = await Category.findOneAndUpdate({ slug: c.slug }, c, { upsert: true, returnDocument: "after", setDefaultsOnInsert: true });
  catMap[c.slug] = doc;
}
console.log(`• ${categories.length} categories ready`);

// Products
let created = 0;
for (const p of products) {
  const cat = catMap[p.cat];
  if (await Product.exists({ name: p.name })) continue;
  await Product.create({
    name: p.name,
    category: cat._id,
    price: p.price,
    mrp: p.mrp,
    images: [`/images/products/${p.img}.svg`],
    flowers: p.flowers,
    occasions: p.occasions,
    color: p.color,
    size: p.size,
    shortDescription: p.short,
    description: describe(p, cat.name),
    isFeatured: !!p.isFeatured,
    isBestSeller: !!p.isBestSeller,
    reviewCount: p.reviewCount || 0,
    rating: 4.6 + Math.round(Math.random() * 4) / 10,
    keywords: [...p.flowers.map((f) => `${f.toLowerCase()} ${cat.name.toLowerCase()}`), ...(cat.keywords || []).slice(0, 2)],
  });
  created++;
}
console.log(`• ${created} products added`);

await mongoose.disconnect();
console.log("🌸 Seed complete");
