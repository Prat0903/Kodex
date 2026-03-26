import React from "react";

const UserCard = ({ user, handleDelete, setEditUser, setToggle }) => {
  return (
    <div className="h-[70%] w-[16%] bg-[#202020af] p-2 rounded-lg border border-gray-300 shadow-xl shadow-gray-200/30">
      <div className="h-[58%] w-full flex items-center justify-center">
        <img
          className="h-full w-full object-cover rounded-full"
          src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=761&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
      </div>
      <div className="flex flex-col justify-center items-center mt-2">
        <p className="text-md font-semibold">{user.name}</p>
        <p className="text-md font-semibold">{user.email}</p>
        <p className="text-md font-semibold">{user.designation}</p>
        <p className="text-md font-semibold">{user.emp_id}</p>
      </div>
      <div className="flex gap-2 mt-3 items-center justify-between px-3 py-2">
        <button
          onClick={() => {
            setEditUser(user);
            setToggle((prev) => !prev);
          }}
          className="px-4 py-2 text-sm bg-amber-400 border border-amber-600 rounded-lg cursor-pointer font-semibold"
        >
          Update
        </button>
        <button
          onClick={() => handleDelete(user.id)}
          className="px-4 py-2 text-sm bg-red-400 border border-red-600 rounded-lg cursor-pointer font-semibold"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default UserCard;
