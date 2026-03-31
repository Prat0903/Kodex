import { createContext, useState } from "react";

export let SessionContext = createContext();

export let ContextProvider = ({ children }) => {
  let [sessions, setSessions] = useState(null);

  console.log(sessions);

  return (
    <SessionContext.Provider value={{ sessions, setSessions }}>
      {children}
    </SessionContext.Provider>
  );
};
