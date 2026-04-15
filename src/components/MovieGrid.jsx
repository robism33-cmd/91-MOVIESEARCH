import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, onOpen }) {
  return (
    <div className="row g-4">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} onOpen={onOpen} />
      ))}
    </div>
  );
}
