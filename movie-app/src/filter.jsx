import { Search } from "lucide-react";

export default function Filter({ titleQuery, setTitleQuery, minRating, setMinRating }) {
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