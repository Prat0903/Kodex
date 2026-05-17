import Link from "next/link";
import React from "react";
import ToggleTheme from "./ToggleTheme";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between border-b-2 px-10 py-5 text-lg">
      <h1>Logo</h1>
      <div className="flex gap-7 font-semibold">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/console">Console</Link>
      </div>
      <div>
        <ToggleTheme />
      </div>
    </div>
  );
};

export default Navbar;
