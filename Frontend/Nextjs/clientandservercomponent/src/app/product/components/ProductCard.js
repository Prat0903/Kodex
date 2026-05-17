"use client";

import React, { use } from "react";

const ProductCard = ({ product }) => {
    let data = use(product);

  return (
    <div className="grid grid-cols-5 gap-3">
      {data.map((product) => (
        <div key={product.id} className="w-64 h-56 border rounded">
          <div onClick={() => console.log("clicked...")} className="p-3">
            <h4>{product.name}</h4>
            <h4>{product.title}</h4>
            <h4>{product.category}</h4>
            <h4>$ {product.price}</h4>
            <p className="line-clamp-2 mt-2 text-green-400">
              {product.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductCard;
