import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  if (!movie.poster_path) return null;
  return (
    <Link to={`/movie/${movie.id}`} className="shrink-0">
      <img
        src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
        alt={movie.title}
        loading="lazy"
        className="h-60 w-40 rounded-md object-cover transition-transform duration-200 hover:scale-105"
      />
    </Link>
  );
}