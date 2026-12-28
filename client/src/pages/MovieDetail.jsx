import WhyYouMayLike from "../components/WhyYouMayLike";
import { useAuth } from "../context/AuthContext";
import { recordHistory } from "../api/history";
import WatchlistButton from "../components/WatchlistButton";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovie } from "../api/movies";

export default function MovieDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setMovie(null);
    setError("");
    getMovie(id)
      .then(setMovie)
      .catch(() => setError("Could not load this movie."));
  }, [id]);

  // Save this movie in the user's viewing history
  useEffect(() => {
    if (!user || !movie) return;
    recordHistory({
      tmdbId: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
    }).catch(() => {});
  }, [user, movie]);

  if (error) return <p className="p-10 pt-24 text-red-400">{error}</p>;
  if (!movie) return <p className="p-10 pt-24 text-gray-400">Loading...</p>;

  const trailer = movie.videos?.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );

  return (
    <div>
      <div
        className="h-[55vh] bg-cover bg-center"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`
            : "none",
        }}
      >
        <div className="h-full bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/50 to-black/40" />
      </div>

      <div className="-mt-40 px-6 pb-16 md:px-12">
        <Link to="/" className="text-sm text-gray-300 hover:text-white">&larr; Back</Link>

        <div className="mt-4 flex flex-col gap-8 md:flex-row">
          {movie.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-56 rounded-lg shadow-xl"
            />
          )}

          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold">{movie.title}</h1>
            {movie.tagline && <p className="mt-1 italic text-gray-400">{movie.tagline}</p>}

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-300">
              <span>&#9733; {movie.vote_average?.toFixed(1)}</span>
              {movie.release_date && <span>{movie.release_date.slice(0, 4)}</span>}
              {movie.runtime > 0 && <span>{movie.runtime} min</span>}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {movie.genres?.map((g) => (
                <span key={g.id} className="rounded-full bg-white/10 px-3 py-1 text-xs">
                  {g.name}
                </span>
              ))}
            </div>

            <p className="mt-5 leading-relaxed text-gray-200">{movie.overview}</p>

            <div className="mt-6">
              <WatchlistButton movie={movie} />
            </div>

            <WhyYouMayLike movieId={movie.id} />
          </div>
        </div>

        {trailer && (
          <div className="mt-10">
            <h2 className="mb-3 text-xl font-semibold">Trailer</h2>
            <div className="aspect-video max-w-3xl overflow-hidden rounded-lg">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${trailer.key}`}
                title={`${movie.title} trailer`}
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}