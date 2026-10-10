import { getLinks } from "../services/home.api";

export let useHome = () => {
  let fetchLinks = async ({ username }) => {
    try {
      let links = await getLinks({ username });
      console.log(links);
    } catch (error) {
      console.log(error);
    }
  };

  return { fetchLinks };
};
