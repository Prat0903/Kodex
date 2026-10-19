import axios from "axios";

let authApiInstance = axios.create({
  baseURL: "/api/auth",
  withCredentials: true,
});

export let registerUser = async ({ username, email, password }) => {
  let response = await authApiInstance.post("/register", {
    username,
    email,
    password,
  });
  console.log(response.data);
  return response.data;
};

export let loginUser = async ({ email, password }) => {
  let response = await authApiInstance.post("/login", {
    email,
    password,
  });
  console.log(response.data);
  return response.data;
};

export let logoutUser = async () => {
  let response = await authApiInstance.get("/logout");
  return response.data;
};
