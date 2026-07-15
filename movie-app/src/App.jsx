import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import seedMovies from "./data/movies";

export default function App() {
  const [movies, setMovies] = useState(seedMovies);

  const handleAddMovie = (movie) => {
    setMovies((prev) => [movie, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#12100e] text-[#ede6da] font-sans">
      <div
        className="h-3 w-full"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, #0d0b09 0 8px, transparent 8px 20px)",
          backgroundColor: "#332b24",
        }}
      />

      <Routes>
        <Route path="/" element={<Home movies={movies} onAddMovie={handleAddMovie} />} />
        <Route path="/movies/:id" element={<MovieDetails movies={movies} />} />
      </Routes>

      <div
        className="h-3 w-full"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, #0d0b09 0 8px, transparent 8px 20px)",
          backgroundColor: "#332b24",
        }}
      />
    </div>
  );
}