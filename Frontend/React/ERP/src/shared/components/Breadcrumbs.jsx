import React from "react";
import { Link, useLocation } from "react-router";

const Breadcrumbs = () => {
  let { pathname } = useLocation();

  let pathNames = pathname.split("/").filter((elem) => elem);

  return (
    <div className="flex gap-3 cursor-pointer text-blue-500 font-semibold">
      {pathNames.map((path) => {
        return (
          <Link to={`/${path}`} key={path}>
            {path.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
};

export default Breadcrumbs;
