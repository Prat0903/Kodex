import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ProductCard = () => {
  let { theme } = useContext(ThemeContext);
  return (
    <div
      className={`w-80 h-[46vh] ${theme === "Dark" ? "bg-[#333]" : "bg-[#e7e7e7]"} rounded-lg overflow-hidden shadow-xl ${theme === "Dark" ? "shadow-gray-300/20" : "shadow-gray-900/20"}`}
    >
      <div className="w-full object-cover">
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg">Product Name</h3>
        <h3 className="text-lg">Product Price</h3>
      </div>
      <div className="px-4 flex justify-between">
        <button className="px-4 py-1 bg-yellow-500 rounded-lg cursor-pointer">
          Update
        </button>
        <button className="px-4 py-1 bg-red-500 rounded-lg cursor-pointer">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
