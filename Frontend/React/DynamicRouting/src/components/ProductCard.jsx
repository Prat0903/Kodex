import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  //   console.log("rendering...");
  let navigate = useNavigate();

  let { setCartItems, cartItems } = useContext(CartContext);

  let isInCart = cartItems.find((item) => item.id === product.id);

  let handleCart = () => {
    setCartItems((prev) => [...prev, product]);
    alert("Product added to cart");
  };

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
            <p className="text-lg border border-red-500 p-2 rounded cursor-pointer">
              -
            </p>
            <p className="text-lg">1</p>
            <p className="text-lg border border-green-500 p-2 rounded cursor-pointer">
              +
            </p>
          </div>
        ) : (
          <button
            onClick={handleCart}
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
