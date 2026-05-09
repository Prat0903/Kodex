import React from "react";
import { allSongs } from "../../api/songsAPI";
import SongCard from "../components/SongCard";

const HomePage = () => {
  let songs = allSongs();
  console.log(songs);

  return (
    <div className="grid grid-cols-4 gap-4">
      {songs.map((song, index) => (
        <SongCard song={song} key={index} />
      ))}
    </div>
  );
};

export default HomePage;
