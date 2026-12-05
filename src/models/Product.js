import mongoose from "mongoose";
import slugify from "slugify";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    shortDescription: { type: String, maxlength: 300 },
    description: String,
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number, min: 0 },
    images: [String],
    flowers: [String], // e.g. Jasmine, Rose, Marigold
    occasions: [String], // e.g. Wedding, Pooja, Birthday
    color: String,
    size: String, // e.g. "4 ft", "12 stems"
    stock: { type: Number, default: 50, min: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    // SEO
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text", flowers: "text", occasions: "text" });

productSchema.pre("validate", async function () {
  if (!this.slug || this.isModified("name")) {
    const base = slugify(this.name, { lower: true, strict: true });
    let slug = base;
    let i = 1;
    while (await this.constructor.exists({ slug, _id: { $ne: this._id } })) slug = `${base}-${i++}`;
    this.slug = slug;
  }
});

export default mongoose.model("Product", productSchema);
