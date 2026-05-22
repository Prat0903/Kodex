import React from "react";
import { Star, ShoppingCart } from "lucide-react";

const ProductCard = ({product}) => {
  return (
    <div className="w-68 rounded-lg overflow-hidden bg-black border border-zinc-800">
      
      {/* Top Section */}
      <div className="bg-zinc-200 p-4 pb-8">
        
        {/* Category Badge */}
        <span className="inline-block bg-zinc-500 text-white text-sm font-medium px-4 py-1 rounded-full">
          {product.category}
        </span>

        {/* Product Image */}
        <div className="mt-6 flex justify-center rounded-lg">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-57.5 h-45 object-cover"
          />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-black text-white p-5">
        
        {/* Category */}
        <p className="text-zinc-500 text-sm tracking-wide mb-1">
          {product.category}
        </p>

        {/* Product Title */}
        <h2 className="leading-6 font-semibold mb-2">
          {product.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, index) => (
              <Star key={index} size={16} fill="currentColor" />
            ))}
          </div>

          <span className="text-zinc-500 text-sm">(120)</span>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-700 mb-5"></div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <h3 className="text-lime-400 font-bold">${product.price}</h3>

          <button className="bg-lime-400 text-sm text-black font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:bg-lime-300 transition">
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;