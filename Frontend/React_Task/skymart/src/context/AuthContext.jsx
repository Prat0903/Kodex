import { createContext, useState } from "react";

export let Auth = createContext();

export let AuthContextProvider = ({ children }) => {
  let [registerUsers, setRegisterUsers] = useState([]);
  let [loginUser, setLoginUser] = useState(null);

  return (
    <Auth.Provider
      value={{
        registerUsers,
        setRegisterUsers,
        loginUser,
        setLoginUser,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
