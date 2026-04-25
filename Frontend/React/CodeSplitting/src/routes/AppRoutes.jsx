import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "../layouts/MainLayout";
let Home = lazy(() => import("../pages/Home"));
let About = lazy(() => import("../pages/About"));
let Products = lazy(() => import("../pages/Products"));

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: (
            <Suspense
              fallback={
                <h1 className="text-3xl text-center mt-5">Loading Home...</h1>
              }
            >
              <Home />
            </Suspense>
          ),
        },
        {
          path: "about",
          element: (
            <Suspense
              fallback={
                <h1 className="text-3xl text-center">Loading About...</h1>
              }
            >
              <About />
            </Suspense>
          ),
        },
        {
          path: "products",
          element: (
            <Suspense
              fallback={
                <h1 className="text-3xl text-center">Loaidng Products...</h1>
              }
            >
              <Products />
            </Suspense>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
