import axios from "axios";

let linkApiInstance = axios.create({
  baseURL: "/api/links",
});

export let getLinks = async ({ username }) => {
  let response = await linkApiInstance.get(`/${username}`);
  console.log(response.data);
  return response.data;
};
