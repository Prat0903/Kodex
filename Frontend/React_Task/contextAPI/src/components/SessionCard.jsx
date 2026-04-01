import React, { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

const SessionCard = ({ session }) => {
  let deleteSession = useContext(SessionContext);
  return (
    <div className="p-10">
      <div className="h-72 w-56 bg-[#666] mt-20 rounded-lg p-5 flex flex-col gap-3 items-center shadow-lg shadow-indigo-400/30 -mr-10 hover:scale-105 transition-all duration-300">
        <h4 className="text-lg">
          Topic: <span className="text-xl ">{session.topic}</span>
        </h4>
        <h4 className="text-lg">
          Subject: <span className="text-xl ">{session.subject}</span>
        </h4>
        <h4 className="text-lg">
          Duration: <span className="text-xl ">{session.duration} minutes</span>
        </h4>
        <h4 className="text-lg">
          Priority:{" "}
          {session.priority === "High" ? (
            <span className="text-xl text-red-500">{session.priority}</span>
          ) : session.priority === "Medium" ? (
            <span className="text-xl text-orange-500">{session.priority}</span>
          ) : (
            <span className="text-xl text-green-500">{session.priority}</span>
          )}
        </h4>
        <h4 className="text-lg">
          Deadline: <span className="text-xl ">{session.date}</span>
        </h4>
        <button
          onClick={() => {
            deleteSession.handleDeleteSession(session.id);
          }}
          className="w-[70%] px-4 py-2 bg-red-500 text-white rounded-lg cursor-pointer hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default SessionCard;
