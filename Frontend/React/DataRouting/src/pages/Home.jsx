import React from "react";
import Navbar from "../components/Navbar";
import { Outlet, useLoaderData } from "react-router";
import ProductCard from "../components/ProductCard";

const Home = () => {
  console.log("Home rendering...");

  let products = useLoaderData();
  console.log(products);

  // let productsData = async () => {
  //   let data = await getAllProducts();
  //   console.log(data);
  // };

  // productsData();

  return (
    <div className="grid grid-cols-5 gap-4">
      {products?.map((product) => {
        return <ProductCard product={product} key={product.id} />;
      })}
    </div>
  );
};

export default Home;
