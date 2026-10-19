import { createBrowserRouter } from "react-router";
import Home from "../features/home/pages/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import PublicRoute from "../routes/PublicRoute";
import ProtectedRoute from "../routes/ProtectedRoute";
import MainLayout from "../layouts/MainLayout";

let router = createBrowserRouter([
  {
    path: "/",
    element: <PublicRoute />,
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
  {
    path: "/home",
    element: <ProtectedRoute />,
    children: [
      {
        path: "",
        element: <MainLayout />,
        children: [
          {
            path: "",
            element: <h1>Home</h1>,
          },
          {
            path: "about",
            element: <h1>About</h1>,
          },
          {
            path: ":username",
            element: <Home />,
          },
        ],
      },
    ],
  },
]);

export default router;
