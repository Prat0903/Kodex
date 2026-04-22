import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="h-[10%] flex items-center justify-between mb-2">
      <div>
        <h1 className="text-3xl font-bold">Logo</h1>
      </div>
      <div className="flex gap-10 text-lg font-semibold cursor-pointer">
        <NavLink
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
          to="/products"
        >
          Products
        </NavLink>
      </div>
      <button className="px-4 py-1 bg-black text-white rounded-lg text-lg border cursor-pointer">
        Sign Up
      </button>
    </div>
  );
};

export default Navbar;
