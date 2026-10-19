import { useState, useEffect } from "react";
import { registerUser, loginUser, logoutUser } from "../services/auth.api";

export let useAuth = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage:", error);
      localStorage.removeItem("user");
    } finally {
      setIsLoading(false);
    }
  }, []);

  let userRegister = async (data) => {
    try {
      const response = await registerUser(data);
      if (response.user) {
        setUser(response.user);
        localStorage.setItem("user", JSON.stringify(response.user));
      }
      return response;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  let userLogin = async (data) => {
    try {
      const response = await loginUser(data);
      if (response.user) {
        setUser(response.user);
        localStorage.setItem("user", JSON.stringify(response.user));
      }
      return response;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  let userLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
      localStorage.removeItem("user");
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  return { user, isLoading, userRegister, userLogin, userLogout };
};
