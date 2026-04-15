import { useEffect, useState } from "react";
import { searchMovies } from "../api/omdb";

export default function useMovieSearch(query) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) return;

    const controller = new AbortController();

    async function runSearch() {
      try {
        setLoading(true);
        setError("");
        const result = await searchMovies(query, controller.signal);
        setMovies(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setMovies([]);
          setError(err.message || "Nepavyko gauti filmų sąrašo.");
        }
      } finally {
        setLoading(false);
      }
    }

    runSearch();

    return () => controller.abort();
  }, [query]);

  return { movies, loading, error };
}
