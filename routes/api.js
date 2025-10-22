import express from "express";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

const router = express.Router();

router.get("/health", (_req, res) => res.json({ ok: true }));

// Get products
router.get("/products", async (_req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// Create order
router.post("/orders", async (req, res) => {
  const { customer, items, total } = req.body || {};
  if (!customer?.name || !customer?.email || !Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: "Invalid payload" });
  }
  const order = await Order.create({ customer, items, total: Number(total) || 0 });
  res.status(201).json({ message: "Order placed", orderId: order._id });
});

export default router;