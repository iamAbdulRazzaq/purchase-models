const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

// POST /api/products → Add product
router.post("/", async (req, res) => {
  try {
    const { name, category, description, costPrice, sellingPrice, supplier } =
      req.body;

    if (!name || costPrice == null || sellingPrice == null)
      return res
        .status(400)
        .json({ message: "Name, costPrice, and sellingPrice required" });

    if (supplier) {
      const checkSupplier = await Supplier.findById(supplier);
      if (!checkSupplier)
        return res.status(404).json({ message: "Supplier not found" });
    }

    const product = new Product({
      name,
      category,
      description,
      costPrice,
      sellingPrice,
      supplier,
    });

    await product.save();
    res.status(201).json({ message: "Product added", product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products → All products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find()
      .populate("supplier", "name companyName")
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/products/:id → Single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "supplier",
      "name companyName"
    );
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/products/:id → Update product
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Updated", product });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/products/:id → Delete product
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;