import { Film } from "lucide-react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-24 text-center border border-dashed border-[#332b24] rounded-sm">
        <Film className="w-10 h-10 text-[#5c5044]" />
        <p className="text-[#a99d8d] text-sm">
          No movies match this reel. Try a different title or lower the rating.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}