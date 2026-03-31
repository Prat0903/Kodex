import { createContext, useState } from "react";

export let SessionContext = createContext();

export let ContextProvider = ({ children }) => {
  let [sessions, setSessions] = useState([]);

  let handleDeleteSession = (id) => {
    let filteredSession = sessions.filter((session) => session.id !== id);
    setSessions(filteredSession);
  };

  console.log(sessions);

  return (
    <SessionContext.Provider
      value={{ sessions, setSessions, handleDeleteSession }}
    >
      {children}
    </SessionContext.Provider>
  );
};
