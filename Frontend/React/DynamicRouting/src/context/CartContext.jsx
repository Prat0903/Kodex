import { createContext, useState } from "react";

export let CartContext = createContext();

export let ContextProvider = ({ children }) => {
  let [cartItems, setCartItems] = useState([]);

  let cartLength = cartItems.length;

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, cartLength }}>
      {children}
    </CartContext.Provider>
  );
};
