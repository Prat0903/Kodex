import React from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const Home = () => {
  let fetchProducts = async () => {
    let res = await axios.get("https://dummyjson.com/products");
    console.log("api triggered");
    return res;
  };

  let { data } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: Infinity,
  });

  console.log("tanstack query:", data);

  return (
    <div>
      <h1>Home</h1>
    </div>
  );
};

export default Home;
