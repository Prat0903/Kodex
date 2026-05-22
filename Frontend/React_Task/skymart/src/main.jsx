import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes/AppRoutes.jsx";
import { AuthContextProvider } from "./context/AuthContext.jsx";
import { ProductsContextProvider } from "./context/ProductsContext.jsx";

createRoot(document.getElementById("root")).render(
  <AuthContextProvider>
    <ProductsContextProvider>
      <AppRoutes />
    </ProductsContextProvider>
  </AuthContextProvider>,
);
