import { useState } from "react";
import { recommend } from "../api/ai";
import MovieCard from "../components/MovieCard";

const EXAMPLES = [
  "Funny movies like Brooklyn Nine-Nine under 2 hours",
  "Mind-bending sci-fi with a twist ending",
  "Feel-good movies to watch with family",
];

export default function Recommend() {
  const [prompt, setPrompt] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [asked, setAsked] = useState(false);

  async function ask(text) {
    const q = text.trim();
    if (!q) return;
    setLoading(true);
    setError("");
    setAsked(true);
    try {
      setMovies(await recommend(q));
    } catch (err) {
      setMovies([]);
      setError(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    ask(prompt);
  }

  return (
    <div className="px-6 pt-28 pb-10">
      <h1 className="text-3xl font-bold">AI Picks</h1>
      <p className="mt-1 text-zinc-400">Tell me what you feel like watching.</p>

      <form onSubmit={handleSubmit} className="mt-5 flex max-w-2xl gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. funny movies like Brooklyn Nine-Nine under 2 hours"
          maxLength={300}
          className="w-full rounded bg-zinc-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="rounded bg-red-600 px-5 font-semibold hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask"}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => {
              setPrompt(ex);
              ask(ex);
            }}
            disabled={loading}
            className="rounded-full bg-white/10 px-3 py-1 text-xs hover:bg-white/20 disabled:opacity-50"
          >
            {ex}
          </button>
        ))}
      </div>

      {loading && <p className="mt-6 text-zinc-400">The AI is picking movies for you...</p>}
      {error && <p className="mt-6 rounded bg-red-900/50 p-3 text-red-300">{error}</p>}

      {!loading && !error && asked && movies.length === 0 && (
        <p className="mt-6 text-zinc-400">No movies found. Try rewording your request.</p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
}