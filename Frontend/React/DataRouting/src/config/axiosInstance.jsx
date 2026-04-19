import axios from "axios";

export let axiosInstance = axios.create({
  baseURL: "https://dummyjson.com",
});

axiosInstance.interceptors.response.use(
  (response) => {
    console.log("response in instance", response);
    return response;
  },
  (error) => {
    console.log("error while fetching data", error);
  },
);
