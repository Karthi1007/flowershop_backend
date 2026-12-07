import mongoose from "mongoose";

const tierSchema = new mongoose.Schema(
  {
    upToKm: { type: Number, required: true, min: 0 },
    fee: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

// Single settings document (key "main") edited from the admin dashboard.
const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "main" },
    delivery: {
      // Where distance is measured from (the shop)
      shopPostalCode: { type: String, default: "209000" },
      shopLabel: { type: String, default: "Little India" },
      shopLat: { type: Number, default: 1.3132269 },
      shopLng: { type: Number, default: 103.8604258 },
      // Free delivery inside this straight-line radius
      freeRadiusKm: { type: Number, default: 6, min: 0 },
      // Charges outside the free radius, by distance band (sorted by upToKm)
      tiers: {
        type: [tierSchema],
        default: [
          { upToKm: 10, fee: 8 },
          { upToKm: 15, fee: 12 },
          { upToKm: 25, fee: 15 },
        ],
      },
      // Charge beyond the last band, and when an address can't be located
      beyondFee: { type: Number, default: 20, min: 0 },
      // Optional: free delivery anywhere when the order is at least this amount (0 = off)
      freeAboveAmount: { type: Number, default: 0, min: 0 },
    },
  },
  { timestamps: true }
);

settingsSchema.statics.getMain = async function () {
  return (await this.findOne({ key: "main" })) || (await this.create({ key: "main" }));
};

export default mongoose.model("Settings", settingsSchema);
