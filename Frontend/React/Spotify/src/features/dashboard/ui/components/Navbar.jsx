import React from "react";

const Navbar = () => {
  return (
    <div className="h-[10%] flex justify-between items-center px-5">
      <h1>Spotify</h1>
      <div className="flex gap-6">
        <p>Home Icon</p>
        <div>Search</div>
      </div>
      <button>Login</button>
    </div>
  );
};

export default Navbar;
