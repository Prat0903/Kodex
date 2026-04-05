import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="h-[10%] flex items-center justify-between">
      <h1 className="text-xl font-bold">Company</h1>
      <div className="flex gap-10 text-lg font-semibold">
        <NavLink
          className={({ isActive }) => (isActive ? "text-fuchsia-500" : "")}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "text-fuchsia-500" : "")}
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "text-fuchsia-500" : "")}
          to="/contact"
        >
          Contact
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "text-fuchsia-500" : "")}
          to="/product"
        >
          Product
        </NavLink>
      </div>
      <button className="px-5 py-2 bg-indigo-400 rounded-lg cursor-pointer">
        Sign Up
      </button>
    </div>
  );
};

export default Navbar;
