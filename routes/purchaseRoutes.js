const express = require("express");
const router = express.Router();
const Purchase = require("../models/Purchase");
const Product = require("../models/Product");

// POST /api/purchases → Add purchase and increase stock
router.post("/", async (req, res) => {
  try {
    const { supplier, product, quantity, costPrice, purchasedBy } = req.body;

    if (!supplier || !product || !quantity || !costPrice || !purchasedBy)
      return res.status(400).json({ message: "All fields required" });

    const purchase = new Purchase({
      supplier,
      product,
      quantity,
      costPrice,
      purchasedBy,
    });

    await purchase.save();

    await Product.findByIdAndUpdate(product, { $inc: { stock: quantity } });

    res.status(201).json({ message: "Purchase added", purchase });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/purchases → View all purchases
router.get("/", async (req, res) => {
  try {
    const purchases = await Purchase.find()
      .populate("supplier", "name")
      .populate("product", "name")
      .sort({ date: -1 });
    res.json(purchases);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;