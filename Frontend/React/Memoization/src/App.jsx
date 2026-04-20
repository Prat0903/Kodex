import React from "react";
import About from "./components/About";
import { useState } from "react";

const App = () => {
  console.log("App rendering...");

  let [count, setCount] = useState(0);

  return (
    <div>
      <h1>App - {count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <About />
    </div>
  );
};

export default App;
