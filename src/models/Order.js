import mongoose from "mongoose";

export const ORDER_STATUSES = ["pending", "confirmed", "preparing", "out-for-delivery", "delivered", "cancelled"];

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    image: String,
    price: Number,
    quantity: { type: Number, min: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true, match: [/^[3689]\d{7}$/, "Enter a valid 8-digit Singapore phone number"] },
      email: String,
    },
    shippingAddress: {
      line1: { type: String, required: true }, // block & street, e.g. "Blk 123 Toa Payoh Lor 1"
      unit: String, // e.g. "#05-123"
      building: String, // condo / building name
      city: { type: String, default: "Singapore" },
      postalCode: { type: String, required: true, match: [/^\d{6}$/, "Postal code must be 6 digits"] },
    },
    deliveryDate: Date,
    deliverySlot: String,
    giftMessage: String,
    items: { type: [orderItemSchema], validate: (v) => v.length > 0 },
    subtotal: Number,
    deliveryFee: Number,
    deliveryDistanceKm: Number, // straight-line km from the shop (null if postal code couldn't be located)
    deliveryRule: String, // which charge rule applied, e.g. "Free delivery within 6 km"
    deliveryLocation: { lat: Number, lng: Number },
    total: Number,
    paymentMethod: { type: String, enum: ["cod", "paynow", "online"], default: "cod" },
    paymentStatus: { type: String, enum: ["pending", "paid", "refunded"], default: "pending" },
    status: { type: String, enum: ORDER_STATUSES, default: "pending" },
    notes: String,
  },
  { timestamps: true }
);

orderSchema.pre("validate", function () {
  if (!this.orderNumber) {
    const stamp = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
    this.orderNumber = `SMP-${stamp}${rand}`;
  }
});

export default mongoose.model("Order", orderSchema);
