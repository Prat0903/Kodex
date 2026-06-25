import React from "react";
import { axiosInstance } from "../config/axiosInstance";
import { useDispatch } from "react-redux";
import { removeUser } from "../features/authSlice";

const Home = () => {
  let dispatch = useDispatch();

  let logoutUser = async () => {
    await axiosInstance.get("/auth/logout");
    dispatch(removeUser());
    alert("user logged out");
  };

  return (
    <div className="h-screen bg-[#444] text-white p-5">
      <h1>This is Home Page</h1>
      <button
        onClick={() => logoutUser()}
        className="px-4 py-1 bg-red-500 rounded-lg mt-3 cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
