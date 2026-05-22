import React, { useContext } from "react";
import { Navigate, NavLink } from "react-router";
import { ShoppingCart, LogOut, Zap } from "lucide-react";
import { Auth } from "../context/AuthContext";

const Navbar = () => {
  let { loggedinUser, setLoggedinUser } = useContext(Auth);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[8%] flex items-center justify-between px-28 py-10 bg-[#111111]">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#BAE301] rounded-lg flex items-center justify-center">
          <Zap size={16} className="text-black fill-black" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">
          Sky<span className="text-[#BAE301]">Mart</span>
        </span>
      </div>

      {/* Nav Links */}
      <div className="flex gap-7 text-md font-medium">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-[#BAE301]"
              : "text-gray-400 hover:text-white transition-colors"
          }
          to="/dashboard"
          end
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-[#BAE301]"
              : "text-gray-400 hover:text-white transition-colors"
          }
          to="/dashboard/shop"
        >
          Shop
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-[#BAE301]"
              : "text-gray-400 hover:text-white transition-colors"
          }
          to="/dashboard/about"
        >
          About
        </NavLink>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* User Badge */}
        <div className="flex items-center gap-2 border border-white/15 rounded-lg px-3 py-1.5">
          <div className="w-7 h-7 bg-[#BAE301] rounded-sm flex items-center justify-center text-black text-xs font-bold">
            {loggedinUser.fullName.charAt(0)}
          </div>
          <span className="text-white text-sm font-medium">
            {loggedinUser.fullName}
          </span>
        </div>

        {/* Cart Icon */}
        <button className="w-10 h-10 border border-white/15 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all">
          <ShoppingCart size={20} />
        </button>

        {/* Logout Icon */}
        <button
          onClick={() => {
            localStorage.removeItem("logged user");
            setLoggedinUser(null);
            Navigate("/");
          }}
          className="w-10 h-10 border border-white/15 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all"
        >
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
