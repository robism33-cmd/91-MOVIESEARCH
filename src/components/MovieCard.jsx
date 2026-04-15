export default function MovieCard({ movie, onOpen }) {
  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div
        className="card h-100 shadow-sm border-0 movie-card"
        onClick={() => onOpen(movie.imdbID)}
      >
        <img
          src={poster}
          className="card-img-top"
          alt={movie.Title}
          style={{ height: "360px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title mb-2">{movie.Title}</h5>
          <p className="card-text text-muted mb-3">{movie.Year}</p>
          <button className="btn btn-primary mt-auto">Peržiūrėti</button>
        </div>
      </div>
    </div>
  );
}
