import mongoose from "mongoose";
import slugify from "slugify";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, unique: true, index: true },
    tagline: String,
    description: String,
    image: String,
    // SEO
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

categorySchema.pre("validate", function () {
  if (this.isModified("name") && !this.slug) this.slug = slugify(this.name, { lower: true, strict: true });
});

export default mongoose.model("Category", categorySchema);
