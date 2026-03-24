import React, { useState } from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import AddUserForm from "./components/AddUserForm";

const App = () => {
  let [toggle, setToggle] = useState(false);
  let [users, setUsers] = useState([]);

  return (
    <div className="h-screen bg-black text-white p-3 font-sans">
      <Navbar setToggle={setToggle} toggle={toggle} />
      {toggle ? (
        <AddUserForm setUsers={setUsers} setToggle={setToggle} />
      ) : (
        <div className="h-[90%] p-4 flex flex-wrap gap-8 overflow-auto">
          {users.map((user) => {
            return <UserCard key={user.emp_id} user={user} />;
          })}
        </div>
      )}
    </div>
  );
};

export default App;
