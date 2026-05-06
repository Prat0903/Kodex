import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="h-[8%] flex justify-between px-8 py-5">
      <h1>Logo</h1>
      <div className="flex gap-8">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-red-500 font-semibold" : ""
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            isActive ? "text-red-500 font-semibold" : ""
          }
        >
          Shop
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-red-500 font-semibold" : ""
          }
        >
          About
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "text-red-500 font-semibold" : ""
          }
        >
          Cart
        </NavLink>
      </div>
      <div>
        <button className="px-4 py-1 border bg-gray-700 rounded cursor-pointer">
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Navbar;
