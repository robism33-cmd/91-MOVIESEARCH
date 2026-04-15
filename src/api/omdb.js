const API_KEY = "994672fe";
const BASE_URL = "https://www.omdbapi.com/";

export async function searchMovies(query, signal) {
  const response = await fetch(
    `${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`,
    { signal }
  );
  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Filmų nerasta.");
  }

  return data.Search || [];
}

export async function getMovieDetails(imdbID) {
  const response = await fetch(
    `${BASE_URL}?i=${imdbID}&plot=full&apikey=${API_KEY}`
  );
  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Nepavyko gauti filmo informacijos.");
  }

  return data;
}
