import { createNewLink, getLinks, linkClick } from "../services/home.api";

export let useHome = () => {
  let createLink = async (data) => {
    try {
      let newLink = await createNewLink(data);
      return newLink;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  let fetchLinks = async ({ username }) => {
    try {
      let links = await getLinks({ username });
      return links;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  let handleLinkClick = async ({ linkId }) => {
    try {
      let response = await linkClick({ linkId });
      return response;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  return { createLink, fetchLinks, handleLinkClick };
};
