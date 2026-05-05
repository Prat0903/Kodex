import { nanoid } from "nanoid";
import { storage } from "../../../utils/localStorage";
import { useRHF } from "../../../shared/hooks/useRHF";
import { useEmployeeContext } from "../../../shared/hooks/useContextData";

export let useEmployee = () => {
  let { register, handleSubmit, reset } = useRHF();

  let { setRegisteredEmployees, registeredEmployees } = useEmployeeContext();

  let handleFormSubmit = (data) => {
    let employees = [...registeredEmployees, { ...data, id: nanoid() }];
    setRegisteredEmployees(employees);
    storage.set("registered employees", employees);
    alert("employee registered!!");
    reset();
  };

  return { handleFormSubmit, register, handleSubmit };
};
