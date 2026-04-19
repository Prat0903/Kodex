import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { axiosInstance } from "../config/axiosInstance";

const ProductDetail = () => {
  const { id } = useParams();
  let navigate = useNavigate();
  let [product, setProduct] = useState(null);

  const getSingleProduct = async () => {
    try {
      const res = await axiosInstance.get(`/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log("error while getting product detail", error);
    }
  };

  useEffect(() => {
    if (id) getSingleProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f0ede8] flex items-center justify-center">
        <p className="text-[#888] text-sm">Loading product...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back */}
        <button
          onClick={() => navigate("/dashboard")}
          className="mb-6 text-lg font-semibold text-[#a8a8a8] hover:text-white transition-colors"
        >
          ← Back to Products
        </button>

        <div className="bg-white rounded-3xl border border-[#e8e3dc] shadow-sm overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Image */}
            <div className="md:w-2/5 bg-[#f7f4f0] flex flex-col items-center justify-center p-8 gap-4">
              <img
                src={product.images?.[0] || product.thumbnail}
                alt={product.title}
                className="w-56 h-56 object-contain"
              />
              <div className="flex gap-2 mt-2">
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center p-1 shadow-sm border-2 border-[#1e1e1e]">
                  <img
                    src={product.thumbnail}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="md:w-3/5 p-8 flex flex-col gap-4">
              {/* Category & SKU */}
              <div className="flex items-center gap-2">
                <span className="bg-[#1e1e1e] text-white text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <span className="text-[#bbb] text-xs">SKU: {product.sku}</span>
              </div>

              {/* Title & Brand */}
              <div>
                <h1 className="text-2xl font-bold text-[#1e1e1e] leading-tight">
                  {product.title}
                </h1>
                <p className="text-[#888] text-sm mt-1">
                  by{" "}
                  <span className="text-[#1e1e1e] font-medium">
                    {product.brand}
                  </span>
                </p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-3">
                <span className="text-3xl font-extrabold text-[#1e1e1e]">
                  ${product.price}
                </span>
                <span className="text-sm bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full mb-1">
                  {product.discountPercentage}% OFF
                </span>
              </div>

              {/* Description */}
              <p className="text-[#666] text-sm leading-relaxed">
                {product.description}
              </p>

              <div className="h-px bg-[#f0ede8]" />

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-[#f7f4f0] rounded-2xl p-3">
                  <p className="text-[#aaa] text-xs mb-0.5">Availability</p>
                  <p className="text-green-600 font-semibold">
                    {product.availabilityStatus} ({product.stock} units)
                  </p>
                </div>
                <div className="bg-[#f7f4f0] rounded-2xl p-3">
                  <p className="text-[#aaa] text-xs mb-0.5">Shipping</p>
                  <p className="text-[#1e1e1e] font-medium">
                    {product.shippingInformation}
                  </p>
                </div>
                <div className="bg-[#f7f4f0] rounded-2xl p-3">
                  <p className="text-[#aaa] text-xs mb-0.5">Return Policy</p>
                  <p className="text-[#1e1e1e] font-medium">
                    {product.returnPolicy}
                  </p>
                </div>
                <div className="bg-[#f7f4f0] rounded-2xl p-3">
                  <p className="text-[#aaa] text-xs mb-0.5">Warranty</p>
                  <p className="text-[#1e1e1e] font-medium">
                    {product.warrantyInformation}
                  </p>
                </div>
                <div className="bg-[#f7f4f0] rounded-2xl p-3">
                  <p className="text-[#aaa] text-xs mb-0.5">Min. Order Qty</p>
                  <p className="text-[#1e1e1e] font-medium">
                    {product.minimumOrderQuantity} units
                  </p>
                </div>
                <div className="bg-[#f7f4f0] rounded-2xl p-3">
                  <p className="text-[#aaa] text-xs mb-0.5">Weight</p>
                  <p className="text-[#1e1e1e] font-medium">
                    {product.weight}g
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-1">
                <button className="flex-1 bg-[#1e1e1e] text-white text-sm font-semibold py-3 rounded-2xl hover:opacity-90 transition-all">
                  Add to Cart
                </button>
                <button className="flex-1 bg-[#fdf2f2] text-[#e05c5c] text-sm font-semibold py-3 rounded-2xl hover:bg-red-100 transition-colors">
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
