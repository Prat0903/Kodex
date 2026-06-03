import express from "express";
import ProductModel from "./models/product.model.js";

let app = express();

app.use(express.json());

app.post("/create-product", async (req, res) => {
  try {
    let { name, price, category, description, stock } = req.body;

    if (!name || !price || !category || !stock || !description)
      return res.status(400).json({
        message: "All fields are required",
      });

    let newProduct = await ProductModel.create({
      productName: name,
      price,
      category,
      description,
      stock,
    });

    return res.status(201).json({
      message: "Product created successfully!!",
      product: newProduct,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

export default app;
