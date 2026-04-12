import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  let { cartLength } = useContext(CartContext);

  let navigate = useNavigate();

  return (
    <div className="h-[10%] border border-white flex items-center justify-between p-7 relative">
      <h1 className="text-2xl font-bold">Company</h1>
      <div className="flex gap-10 text-lg font-semibold">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "text-emerald-600" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? "text-emerald-600" : "")}
        >
          Cart
          <sup className="ml-1 text-xl absolute top-4">{cartLength}</sup>
        </NavLink>
      </div>
      <button
        onClick={() => navigate("/auth")}
        className="px-4 py-1 text-lg border border-gray-400 rounded-lg cursor-pointer"
      >
        Login
      </button>
    </div>
  );
};

export default Navbar;
