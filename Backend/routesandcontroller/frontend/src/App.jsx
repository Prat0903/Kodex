import React from "react";
import axios from "axios";

const App = () => {
  let handleClick = () => {
     axios
      .post("http://localhost:3000/users/register", {
        name: "Bangad Billa",
        email: "bangad@billa.com",
        mobile: 123456789,
        password: "123456",
      })
      .then((user) => console.log(user))
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <h1>App</h1>
      <button onClick={handleClick}>Click to call</button>
    </div>
  );
};

export default App;
