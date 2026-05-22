import React, { useContext, useEffect } from "react";
import axios from "axios";
import { Products } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import SearchInput from "../components/SearchInput";

const ShopPage = () => {
  let { products, setProducts } = useContext(Products);

  useEffect(() => {
    (async () => {
      try {
        let res = await axios.get("https://dummyjson.com/products/?limit=40");
        setProducts(res.data.products);
        console.log(products);
      } catch (error) {
        console.log("Error in Products API", error);
      }
    })();
  }, []);

  return (
    <div>
      <div className="flex flex-col gap-3 text-white mt-10 px-23 p-10">
        <h1 className="text-5xl tracking-tight">All Products</h1>
        <h4 className="opacity-50 tracking-tight">
          {products.length} products found
        </h4>
      </div>
      <SearchInput />
      <div className="grid grid-cols-5 gap-4 px-20 py-18">
        {products.map((product) => (
          <ProductCard product={product} />
        ))}
      </div>
    </div>
  );
};

export default ShopPage;
