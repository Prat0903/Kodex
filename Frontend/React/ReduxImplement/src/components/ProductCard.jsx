import { useDispatch } from "react-redux";
import {
  addToCart,
  decrementQuantity,
  removeFromCart,
} from "../features/cartSlice";
import { useLocation } from "react-router";

const ProductCard = ({ product, quantity }) => {
  let dispatch = useDispatch();
  let { pathname } = useLocation();

  return (
    <div className="w-64 border border-gray-200 rounded-xl bg-white flex flex-col text-black">
      <div className="flex items-center justify-center h-48 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-gray-400 capitalize mb-1">
          {product.category}
        </p>
        <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 leading-snug">
          {product.title}
        </p>

        <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
          <span className="text-amber-400">★</span>
          {product.rating.rate} ({product.rating.count})
        </div>

        <p className="text-lg font-semibold text-gray-900 mt-auto mb-3">
          ${product.price.toFixed(2)}
        </p>

        {pathname === "/cart" ? (
          <div className="flex flex-col gap-3">
            <p className="text-semibold text-black">Quantity : {quantity}</p>
            <button
              onClick={() => {
                dispatch(removeFromCart(product));
              }}
              className="w-full py-2 text-sm border text-black border-gray-300 rounded-lg bg-red-300 hover:bg-red-400"
            >
              Remove from cart
            </button>
          </div>
        ) : quantity ? (
          <div className="flex gap-7 text-xl">
            <p
              onClick={() => dispatch(decrementQuantity(product))}
              className="border p-2 rounded cursor-pointer"
            >
              -
            </p>
            <p className="mt-2">{quantity}</p>
            <p
              onClick={() => dispatch(addToCart(product))}
              className="border p-2 rounded cursor-pointer"
            >
              +
            </p>
          </div>
        ) : (
          <button
            onClick={() => {
              dispatch(addToCart(product));
              alert("item added to cart!!");
            }}
            className="w-full py-2 text-sm border text-black border-gray-300 rounded-lg bg-gray-200 hover:bg-gray-400"
          >
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
