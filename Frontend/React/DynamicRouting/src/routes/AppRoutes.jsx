import React from "react";
import { Route, Routes } from "react-router";
import Home from "../screens/Home";
import Cart from "../screens/Cart";
import ProductDetail from "../screens/ProductDetail";
import MoreDetail from "../components/MoreDetail";
import Auth from "../screens/Auth";
import Login from "../components/Login";
import Register from "../components/Register";

const AppRoutes = () => {
  return (
    <div className="mt-5">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />}>
          <Route path="more" element={<MoreDetail />} />
        </Route>
        <Route path="/auth" element={<Auth />}>
          <Route index element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AppRoutes;
