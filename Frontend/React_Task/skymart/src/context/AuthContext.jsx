import { createContext, useState } from "react";

export let Auth = createContext();

export let AuthContextProvider = ({ children }) => {
  let [registeredUsers, setRegisteredUsers] = useState(
    () => JSON.parse(localStorage.getItem("registered users")) || [],
  );
  let [loggedinUser, setLoggedinUser] = useState(
    () => JSON.parse(localStorage.getItem("logged user")) || null,
  );

  console.log("registered users -->", registeredUsers);
  console.log("loggedin user -->", loggedinUser);

  return (
    <Auth.Provider
      value={{
        registeredUsers,
        setRegisteredUsers,
        loggedinUser,
        setLoggedinUser,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
