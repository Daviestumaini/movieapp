import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import MovieList from "../components/MovieList";
import Filter from "../components/Filter";
import AddMovieForm from "../components/AddMovieForm";

// movies and onAddMovie are passed down from App, which owns the state
// so both the Home page and the MovieDetails page can see the same list
export default function Home({ movies, onAddMovie }) {
  const [titleQuery, setTitleQuery] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      const matchesTitle = m.title.toLowerCase().includes(titleQuery.trim().toLowerCase());
      const matchesRating = m.rating >= minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleQuery, minRating]);

  const handleAddMovie = (movie) => {
    onAddMovie(movie);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#c9a15a] uppercase mb-1">Now screening</p>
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

      {showForm && <AddMovieForm onAdd={handleAddMovie} onClose={() => setShowForm(false)} />}
    </div>
  );
}