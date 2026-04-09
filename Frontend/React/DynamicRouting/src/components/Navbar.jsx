import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="h-[10%] border border-white flex items-center justify-between p-7">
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
        </NavLink>
      </div>
      <button className="px-4 py-1 text-lg border border-gray-400 rounded-lg cursor-pointer">
        Sign Up
      </button>
    </div>
  );
};

export default Navbar;
