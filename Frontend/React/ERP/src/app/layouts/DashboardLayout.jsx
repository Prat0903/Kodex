import React from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div className="h-screen bg-[#444] text-white">
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
