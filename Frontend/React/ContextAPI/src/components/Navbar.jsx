import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  let { theme, setTheme } = useContext(ThemeContext);
  return (
    <div
      className={`h-[10vh] flex items-center justify-between px-10 border-2 ${theme === "Dark" ? "border-white" : "border-black"} shadow-lg 
      ${theme === "Dark" ? "shadow-gray-300/30" : "shadow-gray-900/30"}`}
    >
      <h1 className="text-2xl font-bold">Logo</h1>
      <div className="flex gap-10 text-lg font-semibold">
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
      </div>
      <button
        onClick={() => {
          setTheme((prev) => (prev === "Dark" ? "Light" : "Dark"));
        }}
        className="px-5 py-1 rounded-lg text-lg border cursor-pointer"
      >
        {theme === "Dark" ? "Light" : "Dark"}
      </button>
    </div>
  );
};

export default Navbar;
