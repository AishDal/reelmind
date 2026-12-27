import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getWatchlist, addToWatchlist, removeFromWatchlist } from "../api/watchlist";

export default function WatchlistButton({ movie }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  // When logged in, check whether this movie is already saved
  useEffect(() => {
    if (!user) return;
    getWatchlist()
      .then((items) => setSaved(items.some((i) => i.tmdbId === movie.id)))
      .catch(() => {});
  }, [user, movie.id]);

  async function toggle() {
    if (!user) return navigate("/login");
    setBusy(true);
    try {
      if (saved) {
        await removeFromWatchlist(movie.id);
        setSaved(false);
      } else {
        await addToWatchlist({
          tmdbId: movie.id,
          title: movie.title,
          posterPath: movie.poster_path,
        });
        setSaved(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={busy}
      className="rounded bg-white px-5 py-2.5 font-semibold text-black hover:bg-zinc-200 disabled:opacity-50"
    >
      {user && saved ? "✓ In My List (remove)" : "+ Add to My List"}
    </button>
  );
}