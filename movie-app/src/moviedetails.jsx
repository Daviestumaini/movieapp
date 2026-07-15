import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Star } from "lucide-react";

export default function MovieDetails({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => String(m.id) === id);

  // If someone hits a bad/old id, send them back home instead of a blank page
  if (!movie) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-[#c9a15a] hover:text-[#dbb46f] w-fit transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to the reel
      </Link>

      <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-8">
        <div className="aspect-[2/3] w-full bg-[#1a1613] border border-[#332b24] rounded-sm overflow-hidden">
          {movie.posterURL ? (
            <img src={movie.posterURL} alt={`${movie.title} poster`} className="w-full h-full object-cover" />
          ) : null}
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#ede6da]">{movie.title}</h1>
            <div className="flex items-center gap-2 mt-2">
              <Star className="w-4 h-4 text-[#c9a15a] fill-[#c9a15a]" />
              <span className="text-sm text-[#a99d8d] tabular-nums">{movie.rating.toFixed(1)} / 5</span>
            </div>
          </div>
          <p className="text-[#a99d8d] leading-relaxed">{movie.description}</p>
        </div>
      </div>

      {movie.trailerURL && (
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-xl text-[#ede6da]">Trailer</h2>
          <div className="aspect-video w-full rounded-sm overflow-hidden border border-[#332b24]">
            <iframe
              src={movie.trailerURL}
              title={`${movie.title} trailer`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}