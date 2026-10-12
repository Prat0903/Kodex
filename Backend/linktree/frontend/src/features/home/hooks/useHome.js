import { getLinks, linkClick } from "../services/home.api";

export let useHome = () => {
  let fetchLinks = async ({ username }) => {
    try {
      let links = await getLinks({ username });
      return links;
    } catch (error) {
      console.log(error);
    }
  };

  let handleLinkClick = async ({ linkId }) => {
    try {
      let response = await linkClick({ linkId });
      return response;
    } catch (error) {
      console.log(error);
    }
  };

  return { fetchLinks, handleLinkClick };
};
