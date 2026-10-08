import { createBrowserRouter } from "react-router";

let router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Home</h1>,
  },
  {
    path: "about",
    element: <h1>About</h1>,
  },
]);

export default router;
