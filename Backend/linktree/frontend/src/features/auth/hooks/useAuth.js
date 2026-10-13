import { registerUser, loginUser } from "../services/auth.api";

export let useAuth = () => {
  let userRegister = async ({ username, email, password }) => {
    try {
      let newUser = await registerUser({ username, email, password });
      return newUser;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  let userLogin = async ({ email, password }) => {
    try {
      let response = await loginUser({ email, password });
      return response;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  return { userRegister, userLogin };
};
