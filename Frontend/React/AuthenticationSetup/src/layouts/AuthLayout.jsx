import React, { useState } from "react";
import Login from "../components/Login";
import Register from "../components/Register";

const AuthLayout = () => {
  let [toggle, setToggle] = useState(false);

  return (
    <div className="h-screen bg-[#333] text-white font-[helvetica]">
      {toggle ? (
        <Register setToggle={setToggle} />
      ) : (
        <Login setToggle={setToggle} />
      )}
    </div>
  );
};

export default AuthLayout;
