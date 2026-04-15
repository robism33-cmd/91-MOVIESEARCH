import { useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import MovieModal from "./components/MovieModal";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import useMovieSearch from "./hooks/useMovieSearch";
import useMovieDetails from "./hooks/useMovieDetails";

const DEFAULT_SEARCH = "star wars";

export default function App() {
  const [query, setQuery] = useState(DEFAULT_SEARCH);
  const [searchText, setSearchText] = useState(DEFAULT_SEARCH);

  const { movies, loading, error } = useMovieSearch(query);

  const {
    selectedMovie,
    detailsLoading,
    detailsError,
    showModal,
    openMovieDetails,
    closeModal,
  } = useMovieDetails();

  const title = useMemo(() => {
    return query ? `Rezultatai pagal: ${query}` : "Movie Search";
  }, [query]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (!trimmed) return;
    setQuery(trimmed);
  }

  return (
    <div className="app-bg min-vh-100">
      <div className="container py-5">
        <div className="text-center text-white mb-5">
          <h1 className="display-4 fw-bold mb-3">
            Search Jusu megstamiausia Movie
          </h1>
          <p className="lead mb-0 opacity-75">
            React + Hooks + Fetch + OMDb API
          </p>
        </div>

        <div className="row justify-content-center mb-4">
          <div className="col-12 col-lg-8">
            <SearchBar
              value={searchText}
              onChange={setSearchText}
              onSubmit={handleSubmit}
            />
          </div>
        </div>

        <div className="results-box rounded-4 p-3 p-md-4 shadow-lg">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 text-white">
            <h2 className="h4 mb-2 mb-md-0">{title}</h2>
            <span className="opacity-75">Rasta: {movies.length}</span>
          </div>

          {loading ? (
            <LoadingState text="Ieškoma filmų..." light />
          ) : error ? (
            <ErrorState message={error} />
          ) : (
            <MovieGrid movies={movies} onOpen={openMovieDetails} />
          )}
        </div>
      </div>

      {showModal && (
        <MovieModal
          movie={selectedMovie}
          loading={detailsLoading}
          error={detailsError}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
