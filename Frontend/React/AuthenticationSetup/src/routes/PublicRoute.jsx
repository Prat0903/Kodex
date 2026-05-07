import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PublicRoute = () => {
  let { isAuthenticated, isLoading } = useSelector((store) => store.auth);

  if (isAuthenticated) return <Navigate to="/dashboard" />;

  if (isLoading)
    return (
      <h1 className="text-4xl mt-10 text-center font-semibold">Loading...</h1>
    );

  return <Outlet />;
};

export default PublicRoute;
