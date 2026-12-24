import MovieCard from "./MovieCard";

export default function MovieRow({ title, movies }) {
  return (
    <section className="px-6 py-3">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}