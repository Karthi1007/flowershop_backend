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
      phone: { type: String, required: true },
      email: String,
    },
    shippingAddress: {
      line1: { type: String, required: true },
      line2: String,
      city: { type: String, required: true },
      state: String,
      pincode: { type: String, required: true },
    },
    deliveryDate: Date,
    deliverySlot: String,
    giftMessage: String,
    items: { type: [orderItemSchema], validate: (v) => v.length > 0 },
    subtotal: Number,
    deliveryFee: Number,
    total: Number,
    paymentMethod: { type: String, enum: ["cod", "upi", "online"], default: "cod" },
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
