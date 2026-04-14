import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="h-screen bg-[#333] text-white p-5">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default MainLayout;
