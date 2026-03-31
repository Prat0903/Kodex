import React, { useState } from "react";
import SessionList from "./components/SessionList";
import SessionForm from "./components/SessionForm";

const App = () => {
  let [toggle, setToggle] = useState(true);
  return (
    <div>
      {toggle ? (
        <SessionForm setToggle={setToggle} />
      ) : (
        <div>
          <SessionList setToggle={setToggle} />
        </div>
      )}
    </div>
  );
};

export default App;
