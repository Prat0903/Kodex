import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product, quantity }) => {
  let navigate = useNavigate();

  let { handleAddToCart, cartItems, handleIncrement, handleDecrement } =
    useContext(CartContext);

  let isInCart = cartItems.find((item) => item.id === product.id);

  return (
    <div className="h-[50vh] border border-white rounded overflow-hidden px-3">
      <div
        onClick={() => {
          navigate(`/product/${product.id}`);
        }}
        className="mb-2"
      >
        <img className="w-[80%] object-cover" src={product.images[0]} alt="" />
      </div>
      <h2>{product.title}</h2>
      <h2>
        {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
      </h2>
      <h2>${product.price}</h2>
      <div className="w-full flex items-center justify-between mt-3">
        {isInCart ? (
          <div className="flex items-center gap-5">
            <p
              onClick={() => {
                handleDecrement(product.id);
              }}
              className="text-lg border border-red-500 p-2 rounded cursor-pointer"
            >
              -
            </p>
            <p className="text-lg">{quantity}</p>
            <p
              onClick={() => {
                handleIncrement(product.id);
              }}
              className="text-lg border border-green-500 p-2 rounded cursor-pointer"
            >
              +
            </p>
          </div>
        ) : (
          <button
            onClick={() => handleAddToCart(product)}
            className="px-3 py-1 border border-amber-500 rounded-lg cursor-pointer text-lg"
          >
            Add to Cart
          </button>
        )}
        <button className="px-4 py-1 border border-red-500 rounded-lg cursor-pointer text-lg">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
