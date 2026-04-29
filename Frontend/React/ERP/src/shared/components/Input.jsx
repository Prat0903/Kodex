import React from "react";

const Input = ({ label, register, name, rules, error, ...props }) => {
  return (
    <div>
      <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
        {label}
      </label>
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-[#a0aec0]">
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <circle cx="12" cy="10" r="3" />
            <path d="M7 20c0-2.8 2.2-5 5-5s5 2.2 5 5" />
          </svg>
        </span>
        <input
          {...register(name, rules)}
          {...props}
          className="w-full py-2.75 pl-10 pr-3.5 border-[1.5px] border-[#dde4f0] rounded-[10px] text-[14px] text-[#1a2340] bg-[#f7f9fc] outline-none focus:border-[#3e6ee8] focus:bg-white transition-colors placeholder:text-[#b0bdd4]"
        />
      </div>
      {error && (
        <p className="text-red-500 font-semibold text-sm mt-2">
          {error.message}
        </p>
      )}
    </div>
  );
};

export default Input;
