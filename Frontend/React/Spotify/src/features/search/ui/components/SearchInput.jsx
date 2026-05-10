import React from "react";
import { useSearch } from "../../hooks/useSearch";
import SongsContainer from "./SongsContainer";

const SearchInput = ({ ...props }) => {
  let { handleSearch, searchValue, searchedSongs } = useSearch();

  return (
    <div className="w-60">
      <input
        onChange={handleSearch}
        className="w-full border rounded px-2 py-1 text-md"
        {...props}
      />
      {searchValue?.trim() ? <SongsContainer songs={searchedSongs} /> : null}
    </div>
  );
};

export default SearchInput;
