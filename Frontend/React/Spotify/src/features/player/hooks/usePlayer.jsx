import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { pauseSong, playSong } from "../state/playerSlice";

export let usePlayer = () => {
  let dispatch = useDispatch();

  let audioRef = useRef(new Audio());
  console.log(audioRef);

  let { currentPlayingSong, isPlaying } = useSelector((store) => store.player);

  useEffect(() => {
    if (!currentPlayingSong) return;

    audioRef.current.src = currentPlayingSong.url;
    audioRef.current.play();
  }, [currentPlayingSong]);

  useEffect(() => {
    if (!currentPlayingSong) return;

    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  let togglePlayAndPause = () => {
    if (isPlaying) {
      dispatch(pauseSong());
    } else {
      dispatch(playSong());
    }
  };

  return { togglePlayAndPause };
};
