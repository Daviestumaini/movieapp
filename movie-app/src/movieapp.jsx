import { useState, useMemo } from "react";
import { Star, Plus, Search, Film, X, ImageOff } from "lucide-react";

// ---------- Sample seed data ----------
const initialMovies = [
  {
    id: 1,
    title: "Spirited Away",
    description:
      "A young girl wanders into a spirit world and must work in a bathhouse to free her parents and find her way home.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    rating: 4.8,
  },
  {
    id: 2,
    title: "The Dark Knight",
    description:
      "Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos, testing the hero's limits.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 4.7,
  },
  {
    id: 3,
    title: "Breaking Bad",
    description:
      "A high school chemistry teacher turned methamphetamine producer navigates the criminal underworld.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    rating: 4.9,
  },
];

// ---------- Small helper: star rating display ----------
function StarRating({ rating }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {stars.map((s) => {
        const fill =
          rating >= s ? 1 : rating >= s - 0.5 ? 0.5 : 0;
        return (
          <span key={s} className="relative w-3.5 h-3.5 inline-block">
            <Star className="absolute inset-0 w-3.5 h-3.5 text-[#4a4038]" />
            {fill > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star className="w-3.5 h-3.5 text-[#c9a15a] fill-[#c9a15a]" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

// ---------- MovieCard ----------
function MovieCard({ movie }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group relative bg-[#1a1613] border border-[#332b24] rounded-sm overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:border-[#c9a15a]/50">
      {/* film sprocket strip */}
      <div
        className="h-2 w-full flex-shrink-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #0d0b09 0 6px, transparent 6px 14px)",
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
        <p className="text-sm text-[#a99d8d] leading-relaxed line-clamp-3">
          {movie.description}
        </p>
      </div>
    </div>
  );
}

// ---------- MovieList ----------
function MovieList({ movies }) {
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

// ---------- Filter ----------
function Filter({ titleQuery, setTitleQuery, minRating, setMinRating }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c5044]" />
        <input
          type="text"
          value={titleQuery}
          onChange={(e) => setTitleQuery(e.target.value)}
          placeholder="Search by title..."
          className="w-full bg-[#1a1613] border border-[#332b24] rounded-sm pl-9 pr-3 py-2 text-sm text-[#ede6da] placeholder-[#5c5044] focus:outline-none focus:border-[#c9a15a] focus:ring-1 focus:ring-[#c9a15a] transition-colors"
        />
      </div>
      <div className="flex items-center gap-2 sm:w-64">
        <label htmlFor="minRating" className="text-xs text-[#8a7c6c] whitespace-nowrap tracking-wide">
          Min rating {minRating.toFixed(1)}
        </label>
        <input
          id="minRating"
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="flex-1 accent-[#c9a15a]"
        />
      </div>
    </div>
  );
}

// ---------- Add Movie Form ----------
function AddMovieForm({ onAdd, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(3);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    onAdd({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      posterURL: posterURL.trim(),
      rating: Number(rating),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1a1613] border border-[#332b24] rounded-sm w-full max-w-md p-6 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#ede6da]">Add to the reel</h2>
          <button type="button" onClick={onClose} className="text-[#8a7c6c] hover:text-[#ede6da]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <label className="flex flex-col gap-1 text-sm text-[#a99d8d]">
          Title
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-[#12100e] border border-[#332b24] rounded-sm px-3 py-2 text-[#ede6da] focus:outline-none focus:border-[#c9a15a]"
            placeholder="e.g. Parasite"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-[#a99d8d]">
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="bg-[#12100e] border border-[#332b24] rounded-sm px-3 py-2 text-[#ede6da] focus:outline-none focus:border-[#c9a15a] resize-none"
            placeholder="What's it about?"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-[#a99d8d]">
          Poster URL <span className="text-[#5c5044]">(optional)</span>
          <input
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            className="bg-[#12100e] border border-[#332b24] rounded-sm px-3 py-2 text-[#ede6da] focus:outline-none focus:border-[#c9a15a]"
            placeholder="https://..."
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-[#a99d8d]">
          Rating: <span className="text-[#c9a15a] tabular-nums">{Number(rating).toFixed(1)}</span>
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="accent-[#c9a15a]"
          />
        </label>

        {error && <p className="text-sm text-[#c95c5c]">{error}</p>}

        <button
          type="submit"
          className="mt-2 bg-[#c9a15a] hover:bg-[#dbb46f] text-[#12100e] font-medium rounded-sm py-2 transition-colors"
        >
          Add movie
        </button>
      </form>
    </div>
  );
}

// ---------- App ----------
export default function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleQuery, setTitleQuery] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      const matchesTitle = m.title
        .toLowerCase()
        .includes(titleQuery.trim().toLowerCase());
      const matchesRating = m.rating >= minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleQuery, minRating]);

  const handleAddMovie = (movie) => {
    setMovies((prev) => [movie, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#12100e] text-[#ede6da] font-sans">
      {/* top sprocket border */}
      <div
        className="h-3 w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #0d0b09 0 8px, transparent 8px 20px)",
          backgroundColor: "#332b24",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8">
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#c9a15a] uppercase mb-1">
              Now screening
            </p>
            <h1 className="font-serif text-4xl text-[#ede6da]">My Movie Reel</h1>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-[#c9a15a] hover:bg-[#dbb46f] text-[#12100e] font-medium rounded-sm px-4 py-2 transition-colors self-start"
          >
            <Plus className="w-4 h-4" />
            Add movie
          </button>
        </header>

        <Filter
          titleQuery={titleQuery}
          setTitleQuery={setTitleQuery}
          minRating={minRating}
          setMinRating={setMinRating}
        />

        <div className="flex items-center gap-2 text-xs text-[#5c5044] uppercase tracking-wide">
          <span>{filteredMovies.length} of {movies.length} titles</span>
        </div>

        <MovieList movies={filteredMovies} />
      </div>

      {showForm && (
        <AddMovieForm onAdd={handleAddMovie} onClose={() => setShowForm(false)} />
      )}

      {/* bottom sprocket border */}
      <div
        className="h-3 w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #0d0b09 0 8px, transparent 8px 20px)",
          backgroundColor: "#332b24",
        }}
      />
    </div>
  );
}