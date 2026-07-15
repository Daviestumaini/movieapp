import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, ImageOff } from "lucide-react";

function StarRating({ rating }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {stars.map((s) => {
        const fill = rating >= s ? 1 : rating >= s - 0.5 ? 0.5 : 0;
        return (
          <span key={s} className="relative w-3.5 h-3.5 inline-block">
            <Star className="absolute inset-0 w-3.5 h-3.5 text-[#4a4038]" />
            {fill > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="w-3.5 h-3.5 text-[#c9a15a] fill-[#c9a15a]" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function MovieCard({ movie }) {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    // Takes the user to that movie's description + trailer page
    navigate(`/movies/${movie.id}`);
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      className="group relative bg-[#1a1613] border border-[#332b24] rounded-sm overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:border-[#c9a15a]/50"
    >
      <div
        className="h-2 w-full flex-shrink-0"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, #0d0b09 0 6px, transparent 6px 14px)",
          backgroundColor: "#332b24",
        }}
      />
      <div className="aspect-[2/3] w-full bg-[#12100e] overflow-hidden">
        {movie.posterURL && !imgError ? (
          <img
            src={movie.posterURL}
            alt={`${movie.title} poster`}
            className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#5c5044]">
            <ImageOff className="w-8 h-8" />
            <span className="text-xs tracking-wide">No poster</span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-serif text-lg leading-snug text-[#ede6da] truncate" title={movie.title}>
          {movie.title}
        </h3>
        <div className="flex items-center gap-2">
          <StarRating rating={movie.rating} />
          <span className="text-xs text-[#8a7c6c] tabular-nums">{movie.rating.toFixed(1)}</span>
        </div>
        <p className="text-sm text-[#a99d8d] leading-relaxed line-clamp-3">{movie.description}</p>
      </div>
    </div>
  );
}