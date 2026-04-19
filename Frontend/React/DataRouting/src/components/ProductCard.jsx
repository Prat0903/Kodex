import React from "react";
import { useNavigate } from "react-router";

const ProductCard = ({ product }) => {
  let navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#e8e3dc]">
      {/* Image */}
      <div
        onClick={() => navigate(`/dashboard/product/detail/${product.id}`)}
        className="relative bg-[#f7f4f0] h-56 flex items-center justify-center overflow-hidden"
      >
        <img
          src={product.images[0]}
          alt={product.title}
          className="h-44 w-44 object-contain transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-[#1e1e1e] text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
          {product.category}
        </span>
      </div>

      {/* Details */}
      <div className="px-5 py-4">
        <h2 className="text-[17px] font-bold text-[#1e1e1e] leading-tight mb-1 line-clamp-1">
          {product.title}
        </h2>
        <p className="text-[#999] text-xs mb-3">{product.description}</p>

        {/* Price & Stock */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-extrabold text-[#1e1e1e]">
            ${product.price}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-[#1e1e1e] text-white text-sm font-semibold py-2.5 rounded-xl hover:opacity-90 transition-all hover:-translate-y-0.5">
            Add to Cart
          </button>
          <button className="flex-1 bg-[#efb7b7] text-[#e72323] text-sm font-semibold py-2.5 rounded-xl hover:bg-red-100 transition-colors">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
