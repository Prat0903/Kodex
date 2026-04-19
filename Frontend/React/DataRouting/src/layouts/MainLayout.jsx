import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="h-screen bg-[#333] text-white p-2 grid grid-cols-[1fr_7fr]">
      <Navbar />
      <div className="p-5 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
