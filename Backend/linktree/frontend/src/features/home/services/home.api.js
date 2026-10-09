import axios from "axios";

let linkApiInstance = axios.create({
  baseURL: "/api/links",
});
