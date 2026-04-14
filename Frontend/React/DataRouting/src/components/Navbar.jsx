import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between mb-3">
      <h1 className="text-2xl font-semibold">Logo</h1>
      <div className="flex gap-10">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
      <button className="px-3 py-1 border border-gray-400 rounded cursor-pointer">
        Sign Up
      </button>
    </div>
  );
};

export default Navbar;
