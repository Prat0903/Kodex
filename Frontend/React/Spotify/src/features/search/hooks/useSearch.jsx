import { useState } from "react";
import { allSongs } from "../../dashboard/api/songsAPI";

export let useSearch = () => {
  let songs = allSongs();

  let [searchValue, setSearchValue] = useState(null);
  let [searchedSongs, setSearchedSongs] = useState([]);

  let timer;

  let handleSearch = (e) => {
    let value = e.target.value;

    clearTimeout(timer);

    timer = setTimeout(() => {
      setSearchValue(value);

      let filteredSongs = songs.filter((song) =>
        song.title.toLowerCase().includes(value.toLowerCase()),
      );

      console.log("running...");

      setSearchedSongs(filteredSongs);
    }, 500);
  };

  return { handleSearch, searchValue, searchedSongs };
};
