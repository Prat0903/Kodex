import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { Auth } from "../context/AuthContext";

const PublicRoute = () => {
  let { loggedinUser } = useContext(Auth);

  if (loggedinUser) return <Navigate to="/dashboard" />;

  return <Outlet />;
};

export default PublicRoute;
