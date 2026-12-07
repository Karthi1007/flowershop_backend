import { Router } from "express";
import { protect, adminOnly, optionalAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import * as auth from "../controllers/authController.js";
import * as cat from "../controllers/categoryController.js";
import * as prod from "../controllers/productController.js";
import * as ord from "../controllers/orderController.js";
import * as enq from "../controllers/enquiryController.js";
import { stats } from "../controllers/dashboardController.js";
import * as settings from "../controllers/settingsController.js";
import rateLimit from "express-rate-limit";

const r = Router();
const admin = [protect, adminOnly];

r.get("/health", (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// Auth
r.post("/auth/register", auth.register);
r.post("/auth/login", auth.login);
r.get("/auth/me", protect, auth.me);

// Categories
r.get("/categories", cat.listCategories);
r.get("/categories/:slug", cat.getCategory);
r.post("/categories", ...admin, cat.createCategory);
r.put("/categories/:id", ...admin, cat.updateCategory);
r.delete("/categories/:id", ...admin, cat.deleteCategory);

// Products
r.get("/products", optionalAuth, prod.listProducts);
r.get("/products/slugs", prod.productSlugs);
r.get("/products/id/:id", ...admin, prod.getProductById);
r.get("/products/:slug", prod.getProduct);
r.post("/products", ...admin, prod.createProduct);
r.put("/products/:id", ...admin, prod.updateProduct);
r.delete("/products/:id", ...admin, prod.deleteProduct);

// Orders
r.post("/orders", optionalAuth, ord.createOrder);
r.get("/orders/track", ord.trackOrder);
r.get("/orders/mine", protect, ord.myOrders);
r.get("/orders", ...admin, ord.listOrders);
r.get("/orders/:id", ...admin, ord.getOrder);
r.patch("/orders/:id", ...admin, ord.updateOrder);

// Enquiries (wedding / event decoration)
r.post("/enquiries", enq.createEnquiry);
r.get("/enquiries", ...admin, enq.listEnquiries);
r.patch("/enquiries/:id", ...admin, enq.updateEnquiry);
r.delete("/enquiries/:id", ...admin, enq.deleteEnquiry);

// Delivery charges (distance based)
const quoteLimiter = rateLimit({ windowMs: 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false });
r.get("/delivery/quote", quoteLimiter, settings.deliveryQuote);
r.get("/settings/delivery", settings.getDeliverySettings);
r.put("/settings/delivery", ...admin, settings.updateDeliverySettings);

// Dashboard
r.get("/dashboard/stats", ...admin, stats);

// Image upload -> returns ["/uploads/xxx.jpg", ...]
r.post("/uploads", ...admin, upload.array("images", 8), (req, res) => {
  res.status(201).json({ urls: req.files.map((f) => `/uploads/${f.filename}`) });
});

export default r;
