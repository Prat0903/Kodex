import React from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <div className="h-screen bg-[#333] text-white font-[helvetica] p-5 overflow-auto">
      <Navbar />
      <AppRoutes />
    </div>
  );
};

export default App;
