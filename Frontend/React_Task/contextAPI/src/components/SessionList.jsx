import React, { useContext } from "react";
import SessionCard from "./SessionCard";
import { SessionContext } from "../context/SessionContext";

const SessionList = ({ setToggle }) => {
  let sessionList = useContext(SessionContext);
  return (
    <div className="h-screen w-full relative flex">
      <h1 className="absolute -translate-x-[50%] -translate-y-[50%] top-[5%] left-[50%] text-5xl">
        Session List
      </h1>
      <button
        onClick={() => setToggle((prev) => !prev)}
        className="px-5 py-1 bg-blue-500 rounded-lg text-lg cursor-pointer absolute top-6 right-20"
      >
        Add Session
      </button>
      {sessionList.sessions.map((elem) => (
        <SessionCard session={elem} key={elem.id} />
      ))}
    </div>
  );
};

export default SessionList;
