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

app.get("/products", async (req, res) => {
  try {
    let products = await ProductModel.find();

    return res.status(200).json({
      message: "Products fetched successfully!!",
      products,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.get("/product/:id", async (req, res) => {
  try {
    let { id } = req.params;
    let product = await ProductModel.findById(id);

    return res.status(200).json({
      message: "Product fetched successfully!!",
      product,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.put("/product/update/:id", async (req, res) => {
  try {
    let { name, category, description, price, stock } = req.body;
    let { id } = req.params;

    if (!name || !category || !description || !price || !stock)
      return res.status(400).json({
        message: "All fields are required!!",
      });

    let updatedProduct = await ProductModel.findByIdAndUpdate(
      id,
      {
        productName: name,
        stock,
        category,
        price,
        description,
      },
      {
        new: true,
      },
    );

    return res.status(200).json({
      message: "Product updated successfully!!",
      updatedProduct,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.delete("/product/delete/:id", async (req, res) => {
  try {
    let { id } = req.params;
    let product = await ProductModel.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

export default app;
