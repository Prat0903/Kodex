import React from "react";
import { useState } from "react";
import Home from "./components/Home";
import About from "./components/About";

const App = () => {
  console.log("App rendering...");

  let [toggle, setToggle] = useState(false);

  return (
    <div>
      {toggle ? <Home /> : <About />}
      <button
        onClick={() => {
          setToggle((prev) => !prev);
        }}
      >
        Change
      </button>
    </div>
  );
};

export default App;
