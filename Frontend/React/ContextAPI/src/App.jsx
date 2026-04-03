import React, { useContext } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { ThemeContext } from "./context/ThemeContext";

const App = () => {
  let { theme } = useContext(ThemeContext);
  return (
    <div
      className={`h-screen w-full ${theme === "Dark" ? "bg-[#222] text-white" : "bg-[#e7e7e7] text-black"} font-[helvetica]`}
    >
      <Navbar />
      <Home />
    </div>
  );
};

export default App;
