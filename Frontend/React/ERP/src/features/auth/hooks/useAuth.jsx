import { useNavigate } from "react-router";
import { useAuthContext } from "../../../shared/hooks/useContextData";
import { storage } from "../../../utils/localStorage";
import { nanoid } from "nanoid";
import { useRHF } from "../../../shared/hooks/useRHF";

export let useAuth = () => {
  let navigate = useNavigate();

  let { registeredAdmins, setRegisteredAdmins, setLoggedInAdmin } =
    useAuthContext();

  let { reset } = useRHF();

  let handleRegisterFormSubmit = (data) => {
    let admins = [...registeredAdmins, { ...data, id: nanoid() }];
    setRegisteredAdmins(admins);
    storage.set("registered admins", admins);
    alert("admin registered!!");
    navigate("/");
    reset();
  };

  let handleLoginFormSubmit = (data) => {
    let loggedAdmin = registeredAdmins.find(
      (admin) => admin.email === data.email && admin.password === data.password,
    );

    if (loggedAdmin) {
      setLoggedInAdmin(loggedAdmin);
      storage.set("loggedin admin", loggedAdmin);
      alert("admin logged in!!");
    } else {
      alert("invalid credentials!!");
    }

    reset();
  };

  return {
    navigate,
    handleLoginFormSubmit,
    handleRegisterFormSubmit,
  };
};
