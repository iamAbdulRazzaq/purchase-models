const mongoose = require("mongoose");

const PurchaseSchema = new mongoose.Schema(
  {
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Supplier",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    costPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    totalCost: {
      type: Number,
      default: 0,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    purchasedBy: {
      type: String, // You can replace with ObjectId ref to "User" later
      required: true,
    },
  },
  { timestamps: true }
);

// Auto-calculate total cost before saving
PurchaseSchema.pre("save", function (next) {
  this.totalCost = this.quantity * this.costPrice;
  next();
});

module.exports = mongoose.model("Purchase", PurchaseSchema);