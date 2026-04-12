import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

const Home = () => {
  let [products, setProducts] = useState([]);

  let { cartItems } = useContext(CartContext);

  useEffect(() => {
    (async () => {
      try {
        let res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
      } catch (error) {
        console.log("Error in API call", error);
      }
    })();
  }, []);

  return (
    <div className="h-screen grid grid-cols-5 gap-5">
      {products.map((product) => {
        let productInCart = cartItems.find(
          (cartProduct) => cartProduct.id === product.id,
        );
        return (
          <ProductCard
            key={product.id}
            product={product}
            quantity={productInCart?.quantity}
          />
        );
      })}
    </div>
  );
};

export default Home;
