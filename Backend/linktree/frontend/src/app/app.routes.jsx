import { createBrowserRouter } from "react-router";
import Home from "../features/home/pages/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";

let router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        path: "",
        element: <Login />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
  {
    path: "/home",
    element: <h1>Home</h1>,
  },
  {
    path: "/about",
    element: <h1>About</h1>,
  },
  {
    path: "/:username",
    element: <Home />,
  },
]);

export default router;
