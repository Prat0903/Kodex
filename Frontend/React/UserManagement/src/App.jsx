import React, { useState } from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import AddUserForm from "./components/AddUserForm";

const App = () => {
  let [toggle, setToggle] = useState(true);

  return (
    <div className="h-screen bg-black text-white p-3 font-[nunito]">
      <Navbar setToggle={setToggle} toggle={toggle} />
      {toggle ? (
        <AddUserForm />
      ) : (
        <div className="h-[90%] p-4">
          <UserCard />
        </div>
      )}
    </div>
  );
};

export default App;
