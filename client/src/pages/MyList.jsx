import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getWatchlist, removeFromWatchlist } from "../api/watchlist";

export default function MyList() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getWatchlist()
      .then(setItems)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function remove(tmdbId) {
    await removeFromWatchlist(tmdbId);
    setItems((prev) => prev.filter((i) => i.tmdbId !== tmdbId));
  }

  return (
    <div className="px-8 pt-28 pb-10">
      <h1 className="text-3xl font-bold">{user.name}'s List</h1>

      {loading && <p className="mt-4 text-zinc-400">Loading...</p>}

      {!loading && items.length === 0 && (
        <p className="mt-4 text-zinc-400">
          Nothing saved yet. Open a movie and click "Add to My List".
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {items.map((item) => (
          <div key={item.tmdbId}>
            <Link to={`/movie/${item.tmdbId}`}>
              {item.posterPath ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${item.posterPath}`}
                  alt={item.title}
                  className="rounded"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center rounded bg-zinc-800 p-2 text-center text-sm">
                  {item.title}
                </div>
              )}
            </Link>
            <button
              onClick={() => remove(item.tmdbId)}
              className="mt-2 w-full rounded bg-zinc-800 py-1.5 text-sm hover:bg-zinc-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}