import { useState } from "react";
import { X } from "lucide-react";

export default function AddMovieForm({ onAdd, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [trailerURL, setTrailerURL] = useState("");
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
      trailerURL: trailerURL.trim(),
      rating: Number(rating),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1a1613] border border-[#332b24] rounded-sm w-full max-w-md p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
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

        <label className="flex flex-col gap-1 text-sm text-[#a99d8d]">
          Trailer embed URL <span className="text-[#5c5044]">(optional)</span>
          <input
            value={trailerURL}
            onChange={(e) => setTrailerURL(e.target.value)}
            className="bg-[#12100e] border border-[#332b24] rounded-sm px-3 py-2 text-[#ede6da] focus:outline-none focus:border-[#c9a15a]"
            placeholder="https://www.youtube.com/embed/..."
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