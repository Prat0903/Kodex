import React, { useState } from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import AddUserForm from "./components/AddUserForm";

const App = () => {
  let [toggle, setToggle] = useState(false);
  let [users, setUsers] = useState([
    {
      name: "John Doe",
      email: "john@gmail.com",
      designation: "Software Engineer",
      emp_id: "EMP001",
      id: 1,
      mobile: "9876543210",
      role: "manager",
    },
    {
      name: "John Doe",
      email: "john@gmail.com",
      designation: "Software Engineer",
      emp_id: "EMP002",
      id: 2,
      mobile: "9876543211",
      role: "employee",
    },
    {
      name: "John Doe",
      email: "john@gmail.com",
      designation: "Software Engineer",
      emp_id: "EMP003",
      id: 3,
      mobile: "9876543214",
      role: "manager",
    },
    {
      name: "John Doe",
      email: "john@gmail.com",
      designation: "Software Engineer",
      emp_id: "EMP004",
      id: 4,
      mobile: "9876543212",
      role: "employee",
    },
    {
      name: "John Doe",
      email: "john@gmail.com",
      designation: "Software Engineer",
      emp_id: "EMP005",
      id: 5,
      mobile: "9836543210",
      role: "manager",
    },
    {
      name: "John Doe",
      email: "john@gmail.com",
      designation: "Software Engineer",
      emp_id: "EMP006",
      id: 6,
      mobile: "9876543217",
      role: "employee",
    },
    {
      name: "John Doe",
      email: "john@gmail.com",
      designation: "Software Engineer",
      emp_id: "EMP007",
      id: 7,
      mobile: "9876583210",
      role: "manager",
    },
  ]);

  let [editUser, setEditUser] = useState(null);

  let handleDelete = (id) => {
    let filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };

  return (
    <div className="h-screen bg-black text-white p-3 font-sans">
      <Navbar setToggle={setToggle} toggle={toggle} />
      {toggle ? (
        <AddUserForm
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
