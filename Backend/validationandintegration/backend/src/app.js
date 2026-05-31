let express = require("express");
let cors = require("cors");
const ProductModel = require("./models/product.model");

let app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.post("/create-product", async (req, res) => {
  try {
    let { name, category, description, amount, currency, stock } = req.body;

    if (!name || !amount || !stock)
      return res.status(400).json({
        message: "Name, Amount and Stock are required fields",
      });

    let newProduct = await ProductModel.create({
      productName: name,
      category,
      description,
      price: {
        amount,
        currency,
      },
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

module.exports = app;
