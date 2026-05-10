import React from "react";
import { usePlayer } from "../../hooks/usePlayer";

const Player = () => {
  let { togglePlayAndPause } = usePlayer();

  return (
    <div className="h-[10%] flex justify-center items-center mt-3">
      <button
        onClick={() => togglePlayAndPause()}
        className="bg-green-500 rounded-full hover:bg-green-600 shadow-lg transition p-3"
      >
        ▶
      </button>
    </div>
  );
};

export default Player;
