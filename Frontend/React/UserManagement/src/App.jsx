import React, { useState } from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import AddUserForm from "./components/AddUserForm";

const App = () => {
  let [toggle, setToggle] = useState(false);
  let [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || [],
  );

  let [editUser, setEditUser] = useState(null);

  let handleDelete = (id) => {
    let filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
    localStorage.setItem("users", JSON.stringify(filteredUsers));
  };

  return (
    <div className="h-screen bg-black text-white p-3 font-sans">
      <Navbar setToggle={setToggle} toggle={toggle} />
      {toggle ? (
        <AddUserForm
          users={users}
          setUsers={setUsers}
          setToggle={setToggle}
          editUser={editUser}
          setEditUser={setEditUser}
        />
      ) : (
        <div className="h-[90%] p-4 flex flex-wrap gap-8 overflow-auto">
          {users.map((user) => {
            return (
              <UserCard
                key={user.emp_id}
                user={user}
                handleDelete={handleDelete}
                setEditUser={setEditUser}
                setToggle={setToggle}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default App;
