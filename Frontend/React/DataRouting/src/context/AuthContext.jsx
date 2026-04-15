import { createContext, useState } from "react";

export let AuthContext = createContext();

export let AuthProvider = ({ children }) => {
  let [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("reg users")) || [],
  );
  let [loggedInUser, setLoggedInUser] = useState(null);

  return (
    <AuthContext.Provider
      value={{
        setRegisteredUsers,
        registeredUsers,
        setLoggedInUser,
        loggedInUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
