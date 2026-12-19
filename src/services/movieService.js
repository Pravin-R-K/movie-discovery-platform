import axios from "axios";

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const movieApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  timeout: 10000,
  params: {
    api_key: TMDB_API_KEY,
    language: "en-US",
  },
});

export const getApiErrorMessage = (error) => {
  if (error.response) {
    return (
      error.response.data?.status_message ||
      "Something went wrong with the server."
    );
  }

  if (error.request) {
    return "Unable to connect to the server. Please check your internet connection.";
  }

  return "An unexpected error occurred.";
};

// Fetch Trending Movies
export const getTrendingMovies = async () => {
  const response = await movieApi.get("/trending/movie/day");

  return response.data.results;
};

// Fetch Popular Movies
export const getPopularMovies = async () => {
  const response = await movieApi.get("/movie/popular");

  return response.data.results;
};

// Fetch Movie Details
export const getMovieDetails = async (movieId) => {
  const response = await movieApi.get(`/movie/${movieId}`);

  return response.data;
};

// Fetch Similar Movies
export const getSimilarMovies = async (movieId) => {
  const response = await movieApi.get(`/movie/${movieId}/similar`);

  return response.data;
};

// Fetch Movie Genres
export const getMovieGenres = async () => {
  const response = await movieApi.get("/genre/movie/list");

  return response.data.genres;
};

// Search Movies with Request Cancellation
export const searchMovies = async (query, page = 1, signal) => {
  const response = await movieApi.get("/search/movie", {
    params: {
      query: query,
      page: page,
    },
    signal: signal,
  });

  return response.data;
};
