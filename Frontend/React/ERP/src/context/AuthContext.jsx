import { createContext, useEffect, useState } from "react";
import { storage } from "../utils/localStorage";

export let Auth = createContext();

export let AuthContextProvider = ({ children }) => {
  let [registeredAdmins, setRegisteredAdmins] = useState([]);
  let [loggedInAdmin, setLoggedInAdmin] = useState(null);

  console.log("registered admins", registeredAdmins);
  console.log("loggedin admin", loggedInAdmin);

  useEffect(() => {
    let data = storage.get("registered admins");
    setRegisteredAdmins(() => (data ? data : []));

    let loggedData = storage.get("loggedin admin");
    setLoggedInAdmin(loggedData);
  }, []);

  return (
    <Auth.Provider
      value={{
        registeredAdmins,
        setRegisteredAdmins,
        loggedInAdmin,
        setLoggedInAdmin,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
