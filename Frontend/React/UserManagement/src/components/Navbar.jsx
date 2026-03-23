import React from "react";

const Navbar = ({ setToggle, toggle }) => {
  return (
    <div className="h-[10%] flex px-8 py-1 items-center justify-between border border-gray-400 rounded-md">
      <div className="img-container h-full">
        <img
          className="h-full w-full object-cover"
          src="https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/man-user-circle-icon.png"
          alt=""
        />
      </div>
      <div className="flex gap-12 cursor-pointer">
        <p className="text-xl font-semibold">Home</p>
        <p className="text-xl font-semibold">About</p>
        <p className="text-xl font-semibold">Contact</p>
      </div>
      <button
        onClick={() => setToggle((prev) => !prev)}
        className="px-4 py-2 bg-blue-500 text-md rounded-xl cursor-pointer"
      >
        {toggle ? "Show User" : "Add User"}
      </button>
    </div>
  );
};

export default Navbar;
