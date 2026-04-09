import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const Cart = () => {
  let { cartItems } = useContext(CartContext);
  return (
    <div className="grid grid-cols-5 gap-5">
      {cartItems.map((item) => {
        return <ProductCard key={item.id} product={item} />;
      })}
    </div>
  );
};

export default Cart;
