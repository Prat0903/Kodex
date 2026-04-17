import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  let navigate = useNavigate();
  let { setLoggedInUser } = useContext(AuthContext);

  return (
    <div className="flex flex-col justify-between mb-3 border-r px-6 py-2">
      <div className="flex flex-col gap-15">
        <h1 className="text-3xl font-semibold">Logo</h1>
        <div className="flex flex-col gap-7">
          <NavLink to="/dashboard">Home</NavLink>
          <NavLink to="/dashboard/about">About</NavLink>
          <NavLink to="/dashboard/contact">Contact</NavLink>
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
