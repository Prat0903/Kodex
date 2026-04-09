import React from "react";
import { useNavigate } from "react-router";

const ProductCard = ({ product }) => {
  let navigate = useNavigate();

  return (
    <div
      onClick={() => {
        navigate(`/product/${product.id}`);
      }}
      className="h-[50vh] border border-white rounded overflow-hidden px-3"
    >
      <div className="mb-2">
        <img className="w-[80%] object-cover" src={product.images[0]} alt="" />
      </div>
      <h2>{product.title}</h2>
      <h2>
        {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
      </h2>
      <h2>${product.price}</h2>
      <div className="w-full flex items-center justify-between mt-3">
        <button className="px-3 py-1 border border-amber-500 rounded-lg cursor-pointer text-lg">
          Add to Cart
        </button>
        <button className="px-4 py-1 border border-red-500 rounded-lg cursor-pointer text-lg">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
