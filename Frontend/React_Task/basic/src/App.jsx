import React from "react";
import ProductCard from "./components/productCard/ProductCard";

const products = [
  {
    id: 1,
    name: "Nothing Headphone(1)",
    price: 20000,
    category: "Electronics",
    image:
      "https://cdn.sanity.io/images/gtd4w1cq/production/e46a5dce8b323b3601995bb54dc8d818cab0b7bf-4096x2305.jpg?auto=format",
  },
  {
    id: 2,
    name: "CMF Watch",
    price: 4000,
    category: "Gadgets",
    image:
      "https://rukminim2.flixcart.com/image/480/640/xif0q/smartwatch/4/d/6/-original-imagvzaukdwhhgza.jpeg?q=90",
  },
  {
    id: 3,
    name: "Nike Air Force",
    price: 7500,
    category: "Fashion",
    image:
      "https://www.superkicks.in/cdn/shop/files/DD8959-103-5.jpg?v=1690284836",
  },
];

const App = () => {
  return (
    <div>
      <h1 className="title">Our Products</h1>
      <ProductCard products={products} />
    </div>
  );
};

export default App;
