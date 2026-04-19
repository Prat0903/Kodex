import React, { useContext } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  let { pathname } = useLocation();
  let navigate = useNavigate();
  let { setLoggedInUser } = useContext(AuthContext);

  return (
    <div className="flex flex-col justify-between mb-3 border-r px-6 py-2">
      <div className="flex flex-col gap-15">
        <h1 className="text-3xl font-semibold">Logo</h1>
        <div className="flex flex-col gap-7">
          <NavLink
            className={({ isActive }) =>
              isActive && pathname === "/dashboard" ? "text-red-500" : ""
            }
            to="/dashboard"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
            to="/dashboard/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
            to="/dashboard/contact"
          >
            Contact
          </NavLink>
        </div>
      </div>
      <button
        onClick={() => {
          localStorage.removeItem("logged user");
          setLoggedInUser(null);
          navigate("/");
        }}
        className="px-4 py-2 bg-black text-white rounded cursor-pointer mr-4"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
