import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="h-screen bg-[#111] text-white p-5">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
