import React from "react";
import { Route, Routes } from "react-router";
import Home from "../screens/Home";
import Cart from "../screens/Cart";
import ProductDetail from "../screens/ProductDetail";
import MoreDetail from "../components/MoreDetail";

const AppRoutes = () => {
  return (
    <div className="mt-5">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />}>
          <Route path="more" element={<MoreDetail />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AppRoutes;
