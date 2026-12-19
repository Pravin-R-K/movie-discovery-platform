import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import { getMovieDetails, getSimilarMovies } from "../services/movieService";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const movieData = await getMovieDetails(id);

        setMovie(movieData);

        const similarData = await getSimilarMovies(id);

        setSimilarMovies(similarData.results);
      } catch (error) {
        console.error("Movie details error:", error);
        setError("Unable to load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const imageBaseUrl = "https://image.tmdb.org/t/p/";

  const formatRuntime = (minutes) => {
    if (!minutes) return "N/A";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <div className="movie-details-page">
      {/* <Navbar /> */}

      <div className="container py-5">
        {/* Loading */}
        {loading && <Loader message="Loading movie details..." />}

        {/* Error */}
        {!loading && error && <ErrorMessage message={error} />}

        {/* Movie Details */}
        {!loading && !error && movie && (
          <>
            <div
              className="movie-backdrop rounded-4 mb-5"
              style={{
                backgroundImage: movie.backdrop_path
                  ? `linear-gradient(to right, rgba(0,0,0,0.95), rgba(0,0,0,0.3)), url(${imageBaseUrl}original${movie.backdrop_path})`
                  : "none",
              }}
            >
              <div className="row align-items-center p-4 p-md-5">
                {/* Poster */}
                <div className="col-md-4 text-center mb-4 mb-md-0">
                  <img
                    src={
                      movie.poster_path
                        ? `${imageBaseUrl}w500${movie.poster_path}`
                        : "https://placehold.co/500x750?text=No+Poster"
                    }
                    alt={movie.title}
                    className="img-fluid rounded-3 movie-detail-poster"
                  />
                </div>

                {/* Information */}
                <div className="col-md-8 text-white">
                  <h1 className="fw-bold mb-2">{movie.title}</h1>

                  {movie.tagline && (
                    <p className="text-secondary fst-italic">{movie.tagline}</p>
                  )}

                  <div className="d-flex flex-wrap gap-3 mb-3">
                    <span className="text-warning">
                      ★ {Number(movie.vote_average).toFixed(1)} / 10
                    </span>

                    <span>
                      {movie.release_date || "Release date unavailable"}
                    </span>

                    <span>{formatRuntime(movie.runtime)}</span>
                  </div>

                  {/* Genres */}
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {movie.genres?.map((genre) => (
                      <span
                        key={genre.id}
                        className="badge bg-warning text-dark"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>

                  {/* Overview */}
                  <h4 className="fw-bold">Overview</h4>

                  <p className="text-light lh-lg">
                    {movie.overview || "No overview available."}
                  </p>

                  {/* Production Companies */}
                  <h5 className="fw-bold mt-4">Production Companies</h5>

                  <p className="text-secondary">
                    {movie.production_companies?.length > 0
                      ? movie.production_companies
                          .map((company) => company.name)
                          .join(", ")
                      : "Not available"}
                  </p>
                </div>
              </div>
            </div>

            {/* Similar Movies */}
            {similarMovies.length > 0 && (
              <section className="mt-5">
                <h2 className="text-white fw-bold mb-4">Similar Movies</h2>

                <div className="row">
                  {similarMovies.slice(0, 4).map((similarMovie) => (
                    <MovieCard key={similarMovie.id} movie={similarMovie} />
                  ))}
                </div>
              </section>
            )}

            <div className="text-center mt-5">
              <Link to="/search" className="btn btn-outline-warning">
                Explore More Movies
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
