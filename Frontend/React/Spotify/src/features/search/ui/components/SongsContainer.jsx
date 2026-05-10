import React from "react";

const SongsContainer = ({ songs }) => {
  return (
    <div className="w-60 h-64 absolute bg-gray-700 z-5 mt-2 p-2">
      {songs.map((song, index) => (
        <h1 key={index}>{song.title}</h1>
      ))}
    </div>
  );
};

export default SongsContainer;
