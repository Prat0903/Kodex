import React, { Suspense } from "react";
import ProductCard from "./components/ProductCard";

const Product = async () => {
  let res = await fetch("https://fakestoreapi.com/products");
  let data = res.json();

  return (
    <div className="p-5">
      <Suspense
        fallback={
          <h1 className="text-2xl font-semibold tracking-tight">
            Loading products...
          </h1>
        }
      >
        <ProductCard product={data} />
      </Suspense>
    </div>
  );
};

export default Product;
