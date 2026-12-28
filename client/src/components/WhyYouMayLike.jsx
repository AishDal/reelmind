import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { explainMovie } from "../api/ai";

export default function WhyYouMayLike({ movieId }) {
  const { user } = useAuth();
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!user) return null; // only for logged-in users

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await explainMovie(movieId);
      setReason(data.reason);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-5 max-w-xl">
      {!reason && (
        <button
          onClick={load}
          disabled={loading}
          className="rounded border border-white/30 px-4 py-2 text-sm hover:bg-white/10 disabled:opacity-50"
        >
          {loading ? "Thinking..." : "✨ Why you may like this"}
        </button>
      )}

      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}

      {reason && (
        <div className="rounded bg-white/10 p-4">
          <p className="mb-1 text-xs uppercase tracking-wide text-zinc-400">Why you may like this</p>
          <p className="leading-relaxed text-gray-200">{reason}</p>
        </div>
      )}
    </div>
  );
}