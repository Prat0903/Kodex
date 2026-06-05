import React from "react";
import axios from "axios";

const App = () => {
  let handleClick = () => {
    console.log("clicked");
    axios.post("http://localhost:3000/create-user", {
      name: "Bangad Billa",
      email: "bangad@billa.com",
      mobile: 123456789,
      password: "123456",
    });
  };

  return (
    <div>
      <h1>App</h1>
      <button onClick={handleClick}>Click to call</button>
    </div>
  );
};

export default App;
