import React from "react";

const Button = ({ children, className = "", ...props }) => {
  return (
    <div>
      <button
        {...props}
        className={`bg-[#BAE301] text-black font-semibold text-base px-8 py-4 rounded-full hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer ${className}`}
      >
        {children}
      </button>
    </div>
  );
};

export default Button;
