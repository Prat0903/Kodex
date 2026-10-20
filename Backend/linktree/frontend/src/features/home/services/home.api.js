import axios from "axios";

let linkApiInstance = axios.create({
  baseURL: "/api/links",
  withCredentials: true,
});

export let createNewLink = async ({ title, url }) => {
  let response = await linkApiInstance.post("/", {
    title,
    url,
  });
  console.log(response.data);
  return response.data;
};

export let getLinks = async ({ username }) => {
  let response = await linkApiInstance.get(`/${username}`);
  return response.data;
};

export let linkClick = async ({ linkId }) => {
  let response = await linkApiInstance.patch(`/${linkId}/click`);
  console.log(response.data);
  return response.data;
};
