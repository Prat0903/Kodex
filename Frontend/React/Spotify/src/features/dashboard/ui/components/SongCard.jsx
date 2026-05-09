import { useDashboard } from "../../hooks/useDashboard";
import { playNewSong } from "../../../player/state/playerSlice";

const SongCard = ({ song }) => {
  let { dispatch } = useDashboard();

  return (
    <div className="w-45 cursor-pointer rounded-md p-3 bg-[#181818] hover:bg-[#282828] transition-all duration-300 group">
      {/* Thumbnail */}
      <div className="relative w-full aspect-square rounded-md overflow-hidden mb-3 shadow-lg">
        <img
          src={song.thumbnail}
          alt={song.title}
          className="w-full h-full object-cover"
        />

        {/* Dark gradient scrim */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

        {/* Green play button */}
        <button
          onClick={() => {
            dispatch(playNewSong(song));
          }}
          className="absolute bottom-2 right-2 w-10 h-10 rounded-full flex items-center justify-center bg-[#1db954] shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="black"
            style={{ marginLeft: "2px" }}
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </button>
      </div>

      {/* Title */}
      <p className="text-white font-bold text-sm leading-tight truncate">
        {song.title}
      </p>

      {/* Artist + Album */}
      <p className="text-xs mt-1 leading-snug line-clamp-3 text-[#a7a7a7]">
        {song.artist}, {song.album}
      </p>
    </div>
  );
};

export default SongCard;
