import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./app/routes/AppRoutes.jsx";
import { AuthContextProvider } from "./context/AuthContext.jsx";
import { EmployeeContextProvider } from "./context/EmployeeContext.jsx";

createRoot(document.getElementById("root")).render(
  <AuthContextProvider>
    <EmployeeContextProvider>
      <AppRoutes />
    </EmployeeContextProvider>
  </AuthContextProvider>,
);
