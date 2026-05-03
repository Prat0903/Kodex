import { createContext, useEffect, useState } from "react";
import { storage } from "../utils/localStorage";

export let Employee = createContext();

export let EmployeeContextProvider = ({ children }) => {
  let [registeredEmployees, setRegisteredEmployees] = useState([]);

  useEffect(() => {
    let data = storage.get("registered employees");
    setRegisteredEmployees(() => (data ? data : []));
  }, []);

  return (
    <Employee.Provider
      value={{
        registeredEmployees,
        setRegisteredEmployees,
      }}
    >
      {children}
    </Employee.Provider>
  );
};
