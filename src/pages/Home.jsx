import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import { getTrendingMovies, getPopularMovies } from "../services/movieService";

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const [trending, popular] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
        ]);

        setTrendingMovies(trending);
        setPopularMovies(popular);
      } catch (error) {
        console.error("Error fetching movies:", error);
        setError("Unable to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const featuredMovie = trendingMovies[0];

  const backdropUrl = featuredMovie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}`
    : "";

  return (
    <div className="home-page">
      {/* <Navbar /> */}

      {/* Featured Movie */}
      {!loading && featuredMovie && (
        <section
          className="featured-hero"
          style={{
            backgroundImage: backdropUrl
              ? `linear-gradient(to right, rgba(0,0,0,0.95), rgba(0,0,0,0.2)), url(${backdropUrl})`
              : "none",
          }}
        >
          <div className="container">
            <div className="featured-content">
              <span className="badge bg-warning text-dark mb-3">
                TRENDING MOVIE
              </span>

              <h1 className="display-3 fw-bold text-white">
                {featuredMovie.title}
              </h1>

              <div className="d-flex gap-3 align-items-center my-3">
                <span className="text-warning fs-5">
                  ★ {Number(featuredMovie.vote_average).toFixed(1)}
                </span>

                <span className="text-white">
                  {featuredMovie.release_date
                    ? featuredMovie.release_date.split("-")[0]
                    : "N/A"}
                </span>
              </div>

              <p className="featured-overview text-light">
                {featuredMovie.overview}
              </p>

              <Link
                to={`/movie/${featuredMovie.id}`}
                className="btn btn-warning btn-lg mt-3"
              >
                View Details
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="container py-5">
        {/* Loading */}
        {loading && <Loader message="Loading movies..." />}
        
        {/* Error */}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <>
            {/* Trending Movies */}
            <section className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-white fw-bold">Trending Movies</h2>

                <Link
                  to="/search"
                  className="text-warning text-decoration-none"
                >
                  Explore All →
                </Link>
              </div>

              <div className="row">
                {trendingMovies.slice(0, 8).map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>

            {/* Popular Movies */}
            <section className="mb-5">
              <h2 className="text-white fw-bold mb-4">Popular Movies</h2>

              <div className="row">
                {popularMovies.slice(0, 8).map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
