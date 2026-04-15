import { useState } from "react";
import { getMovieDetails } from "../api/omdb";

export default function useMovieDetails() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [showModal, setShowModal] = useState(false);

  async function openMovieDetails(imdbID) {
    try {
      setShowModal(true);
      setDetailsLoading(true);
      setDetailsError("");
      setSelectedMovie(null);

      const data = await getMovieDetails(imdbID);
      setSelectedMovie(data);
    } catch (err) {
      setDetailsError(err.message || "Nepavyko užkrauti filmo informacijos.");
    } finally {
      setDetailsLoading(false);
    }
  }

  function closeModal() {
    setShowModal(false);
    setSelectedMovie(null);
    setDetailsError("");
  }

  return {
    selectedMovie,
    detailsLoading,
    detailsError,
    showModal,
    openMovieDetails,
    closeModal,
  };
}
