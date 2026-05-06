import { useEffect, useState } from "react";
import { axiosInstance } from "../config/axiosInstance";
import ProductCard from "../components/ProductCard";
import { useSelector } from "react-redux";

const Shop = () => {
  let [products, setProducts] = useState([]);
  let { cartItems } = useSelector((store) => store.cart);

  useEffect(() => {
    (async () => {
      try {
        let res = await axiosInstance.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.log("Error in API call", error);
      }
    })();
  }, []);

  return (
    <div className="grid grid-cols-5 gap-3">
      {products.map((product) => {
        let cartItem = cartItems.find((elem) => elem.id === product.id);
        return (
          <ProductCard
            product={product}
            key={product.id}
            quantity={cartItem?.quantity}
          />
        );
      })}
    </div>
  );
};

export default Shop;
