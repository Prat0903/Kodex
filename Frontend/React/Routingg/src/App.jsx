import React from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  return (
    <div className="h-screen bg-[#333] text-white px-7">
      <Navbar />
      <AppRoutes />
    </div>
  );
};

export default App;
