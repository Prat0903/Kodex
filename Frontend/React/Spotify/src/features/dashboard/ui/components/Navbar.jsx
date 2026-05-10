import React from "react";
import SearchInput from "../../../search/ui/components/SearchInput";

const Navbar = () => {
  return (
    <div className="h-[10%] flex justify-between items-center px-5">
      <h1>Spotify</h1>
      <div className="flex gap-6 items-center">
        <p>Home Icon</p>
        <div>
          <SearchInput placeholder="Search any song" type="text" />
        </div>
      </div>
      <button className="px-4 py-1 rounded border border-gray-600 text-sm cursor-pointer">
        Login
      </button>
    </div>
  );
};

export default Navbar;
