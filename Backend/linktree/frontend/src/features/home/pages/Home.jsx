import { useParams } from "react-router";
import { useHome } from "../hooks/useHome";
import { useEffect } from "react";

const Home = () => {
  let { username } = useParams();

  let { fetchLinks } = useHome();

  useEffect(() => {
    fetchLinks({ username });
  }, [username]);

  console.log(username);

  return <div></div>;
};

export default Home;
