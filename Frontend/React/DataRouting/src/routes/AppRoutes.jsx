import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../components/Login";
import Register from "../components/Register";
import ProtectedDashboard from "./ProtectedDashboard";
import DisableAuth from "./DisableAuth";
import { getAllProducts } from "../api/productsApi";
import ProductDetail from "../pages/ProductDetail";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/dashboard",
      element: <ProtectedDashboard />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "",
              loader: async () => {
                let data = await getAllProducts();
                return data;
              },
              hydrateFallbackElement: (
                <h1 className="text-4xl tracking-tight font-semibold">
                  Products Loading...
                </h1>
              ),
              element: <Home />,
            },
            {
              path: "about",
              element: <About />,
            },
            {
              path: "contact",
              element: <Contact />,
            },
            {
              path: "product/detail/:id",
              element: <ProductDetail />,
            },
          ],
        },
      ],
    },
    {
      path: "/",
      element: <DisableAuth />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "register",
              element: <Register />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
