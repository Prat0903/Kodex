import React from "react";
import About from "./components/About";
import { useState } from "react";
import { useCallback } from "react";
import { useMemo } from "react";

const App = () => {
  console.log("App rendering...");

  let [count, setCount] = useState(0);

  let greet = useCallback(() => {
    console.log("hey there!!!");
  }, []);

  let heavyCalculation = useMemo(() => {
    console.log("Heavy calculation running...");
    for (let i = 0; i < 1000000000; i++) {}
  }, []);

  return (
    <div>
      <h1>App - {count}</h1>
      <h1>Heavy Calculation - {heavyCalculation}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <About greet={greet} />
    </div>
  );
};

export default App;
