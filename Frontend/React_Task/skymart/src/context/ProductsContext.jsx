import { createContext, useState } from "react";

export let Products = createContext();

export let ProductsContextProvider = ({ children }) => {
  let [products, setProducts] = useState([]);
  console.log("products-->", products);

  return (
    <Products.Provider value={{ products, setProducts }}>
      {children}
    </Products.Provider>
  );
};
