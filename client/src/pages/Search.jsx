import { useEffect, useState } from "react";
import { searchMovies } from "../api/movies";
import useDebounce from "../hooks/useDebounce";
import MovieCard from "../components/MovieCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const debounced = useDebounce(query, 400);

  useEffect(() => {
    const q = debounced.trim();
    if (!q) {
      setResults([]);
      return;
    }

    let cancelled = false; // ignore old answers that arrive late
    setLoading(true);
    setError("");

    searchMovies(q)
      .then((data) => {
        if (!cancelled) setResults(data);
      })
      .catch(() => {
        if (!cancelled) setError("Search failed. Is the server running?");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debounced]);

  return (
    <div className="px-6 pt-28 pb-10">
      <div className="relative w-full max-w-xl">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400"
  >
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
  <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search movies..."
    autoFocus
    className="w-full rounded bg-zinc-800 p-3 pl-10 text-lg outline-none focus:ring-2 focus:ring-red-600"
  />
</div>
      {loading && <p className="mt-4 text-zinc-400">Searching...</p>}
      {error && <p className="mt-4 text-red-400">{error}</p>}

      {!loading && !error && debounced.trim() && results.length === 0 && (
        <p className="mt-4 text-zinc-400">No movies found for "{debounced}".</p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {results.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
}