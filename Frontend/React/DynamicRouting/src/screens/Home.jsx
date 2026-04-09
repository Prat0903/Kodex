import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const Home = () => {
  let [products, setProducts] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        let res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
      } catch (error) {
        console.log("Error in API call", error);
      }
    })();
  }, []);

  return (
    <div className="h-screen grid grid-cols-5 gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default Home;
