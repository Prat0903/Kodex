import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router";

const DisableAuth = () => {
  let { loggedInUser } = useContext(AuthContext);

  if (loggedInUser) {
    return <Navigate to="/dashboard" />;
  }

  return <Outlet />;
};

export default DisableAuth;
