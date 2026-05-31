let mongoose = require("mongoose");

let productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["MEN", "WOMEN", "KIDS"],
      default: "MEN",
    },
    description: {
      type: String,
      default: "This is a Product",
    },
    price: {
      amount: {
        type: Number,
        required: true,
      },
      currency: {
        type: String,
        enum: ["INR", "USD"],
        default: "INR",
      },
    },
    stock: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

let ProductModel = mongoose.model("products", productSchema);

module.exports = ProductModel;
