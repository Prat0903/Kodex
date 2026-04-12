import { createContext, useState } from "react";

export let CartContext = createContext();

export let ContextProvider = ({ children }) => {
  let [cartItems, setCartItems] = useState([]);
  console.log(cartItems);

  let cartLength = cartItems.length;

  let handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    alert("Product added to cart");
  };

  let handleIncrement = (id) => {
    let product = cartItems.find((elem) => elem.id === id);
    product.quantity += 1;
    setCartItems([...cartItems]);
  };

  let handleDecrement = (id) => {
    let product = cartItems.find((elem) => elem.id === id);
    if (product.quantity > 1) {
      product.quantity -= 1;
      setCartItems([...cartItems]);
    } else {
      let updatedCart = cartItems.filter((elem) => elem.id !== id);
      setCartItems(updatedCart);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        cartLength,
        handleAddToCart,
        handleIncrement,
        handleDecrement,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
