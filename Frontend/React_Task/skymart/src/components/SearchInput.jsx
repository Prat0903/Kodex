import React from "react";

const SearchInput = () => {
  return (
    <div className="p-3 rounded-2xl border border-white bg-[#111] flex items-center gap-2.5 w-[88%] ml-22">
      <div className="flex-1 flex items-center gap-2 bg-[#1a1a1a] border border-white/10 rounded-full px-4 py-2">
        <svg
          className="w-4 h-4 text-white/35 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search products..."
          className="flex-1 bg-transparent border-none outline-none text-white/45 placeholder-white/35 text-sm py-2"
        />
      </div>

      <div className="flex items-center gap-2 bg-[#1e1e1e] border border-white/15 rounded-xl px-3.5 py-3 text-sm text-white/85 whitespace-nowrap cursor-pointer shrink-0">
        All Categories
        <svg
          className="w-3.5 h-3.5 text-white/50"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      <div className="flex items-center gap-2 bg-[#1e1e1e] border border-white/15 rounded-lg px-3.5 py-3 text-sm text-white/85 whitespace-nowrap cursor-pointer shrink-0">
        Featured
        <svg
          className="w-3.5 h-3.5 text-white/50"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  );
};

export default SearchInput;
