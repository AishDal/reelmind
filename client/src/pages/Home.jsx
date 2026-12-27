import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTrending, getTopRated, getByGenre } from "../api/movies";
import { getHistory } from "../api/history";
import { useAuth } from "../context/AuthContext";
import MovieRow from "../components/MovieRow";

export default function Home() {
  const { user } = useAuth();
  const [rows, setRows] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getTrending(), getTopRated(), getByGenre(28), getByGenre(35), getByGenre(27)])
      .then(([trending, topRated, action, comedy, horror]) =>
        setRows({ trending, topRated, action, comedy, horror })
      )
      .catch(() => setError("Could not load movies. Is the server running?"));
  }, []);

  // Load Continue Watching only when logged in
  useEffect(() => {
    if (!user) {
      setHistory([]);
      return;
    }
    getHistory()
      .then((items) =>
        setHistory(
          // Convert saved items into the same shape TMDB movies have
          items.map((i) => ({ id: i.tmdbId, title: i.title, poster_path: i.posterPath }))
        )
      )
      .catch(() => {});
  }, [user]);

  if (error) return <p className="p-10 pt-24 text-red-400">{error}</p>;
  if (!rows) return <p className="p-10 pt-24 text-gray-400">Loading...</p>;

  const hero = rows.trending.find((m) => m.backdrop_path) || rows.trending[0];

  return (
    <div>
      <header
        className="flex h-[70vh] items-end bg-cover bg-center"
        style={{ backgroundImage: `url(https://image.tmdb.org/t/p/w1280${hero.backdrop_path})` }}
      >
        <div className="w-full bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/60 to-transparent px-6 pb-16 pt-40">
          <h1 className="max-w-2xl text-4xl font-extrabold md:text-5xl">{hero.title}</h1>
          <p className="mt-3 line-clamp-3 max-w-xl text-gray-300">{hero.overview}</p>
          <Link
            to={`/movie/${hero.id}`}
            className="mt-5 inline-block rounded bg-white px-6 py-2 font-semibold text-black hover:bg-gray-200"
          >
            More info
          </Link>
        </div>
      </header>

      {user && history.length > 0 && (
        <MovieRow title="Continue Watching" movies={history} />
      )}
      <MovieRow title="Trending This Week" movies={rows.trending} />
      <MovieRow title="Top Rated" movies={rows.topRated} />
      <MovieRow title="Action" movies={rows.action} />
      <MovieRow title="Comedy" movies={rows.comedy} />
      <MovieRow title="Horror" movies={rows.horror} />
    </div>
  );
}