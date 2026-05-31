let express = require("express");

let app = express();

app.use(express.json());

let products = [];

app.post("/getProducts", (req, res) => {
  products.push(req.body);

  return res.status(201).json({
    message: "Products created successfully!!",
  });
});

app.get("/products", (req, res) => {
  return res.status(200).json({
    message: "Products fetched successfully!!",
    products,
  });
});

app.get("/products/:id", (req, res) => {
  let { id } = req.params;

  return res.status(200).json({
    message: "Product fetched successfully",
    products: products[id],
  });
});

app.put("/products/update/:id", (req, res) => {
  let { id } = req.params;

  products[id] = req.body;

  return res.status(200).json({
    message: "Product updated successfully!!",
  });
});

app.delete("/products/delete/:id", (req, res) => {
  let { id } = req.params;

  products.splice(id, 1);

  return res.status(200).json({
    message: "Product deleted successfully!!",
  });
});

module.exports = app;
