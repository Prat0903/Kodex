import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const ProtectedDashboard = () => {
  let { loggedInUser } = useContext(AuthContext);

  if (!loggedInUser) {
    toast.error("User not authorized!!");
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default ProtectedDashboard;
