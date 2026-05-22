import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-[#111] text-white p-5">
      <div>
        <Navbar />
      </div>
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
