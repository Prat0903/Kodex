import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const CartPage = () => {
  let { cartItems } = useSelector((store) => store.cart);

  if (cartItems.length < 1) {
    return (
      <div className="h-[85vh] flex justify-center items-center">
        <h1 className="text-7xl font-semibold">No items added!!</h1>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-5 gap-3 mt-5">
      {cartItems.map((product) => (
        <ProductCard
          product={product}
          key={product.id}
          quantity={product.quantity}
        />
      ))}
    </div>
  );
};

export default CartPage;
