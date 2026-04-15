import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="h-screen bg-[#333] text-white p-3">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
