import React from "react";

const Button = ({ isValid, text }) => {
  return (
    <div>
      <button
        disabled={!isValid}
        className={`w-full py-3.25 ${isValid ? "bg-[#1a2340]" : "bg-gray-500"} text-white rounded-xl text-[15px] font-semibold flex items-center justify-center gap-2.5 tracking-wide ${isValid ? "hover:bg-[#232e52]" : ""} active:scale-[0.99] transition-all mb-5`}
      >
        {text}
        <svg
          className="w-4.75 h-4.75"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
      </button>
    </div>
  );
};

export default Button;
