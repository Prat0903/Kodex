import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const Cart = () => {
  let { cartItems } = useContext(CartContext);
  return (
    <div className="grid grid-cols-5 gap-5">
      {cartItems.map((item) => {
        let productInCart = cartItems.find(
          (cartProduct) => cartProduct.id === item.id,
        );
        return (
          <ProductCard
            key={item.id}
            product={item}
            quantity={productInCart?.quantity}
          />
        );
      })}
    </div>
  );
};

export default Cart;
