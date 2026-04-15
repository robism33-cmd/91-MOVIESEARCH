import MovieMeta from "./MovieMeta";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";

export default function MovieModal({ movie, loading, error, onClose }) {
  if (!movie && !loading && !error) return null;

  const poster =
    movie?.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="modal-backdrop-custom" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 p-md-5">
          {loading ? (
            <LoadingState text="Kraunami filmo duomenys..." light />
          ) : error ? (
            <ErrorState message={error} variant="danger" />
          ) : (
            <div className="row g-4 align-items-start">
              <div className="col-12 col-md-4 col-lg-3">
                <img
                  src={poster}
                  alt={movie.Title}
                  className="img-fluid rounded-4 shadow"
                />
              </div>

              <div className="col-12 col-md-8 col-lg-9">
                <h2 className="fw-bold mb-3">{movie.Title}</h2>
                <MovieMeta movie={movie} />
                <p className="lead mb-3">{movie.Plot}</p>

                <div className="row g-3 small">
                  <div className="col-sm-6">
                    <strong>Režisierius:</strong> {movie.Director}
                  </div>
                  <div className="col-sm-6">
                    <strong>Aktoriai:</strong> {movie.Actors}
                  </div>
                  <div className="col-sm-6">
                    <strong>Trukmė:</strong> {movie.Runtime}
                  </div>
                  <div className="col-sm-6">
                    <strong>Kalba:</strong> {movie.Language}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="border-top border-secondary p-3 d-flex justify-content-end">
          <button className="btn btn-outline-light px-4" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
