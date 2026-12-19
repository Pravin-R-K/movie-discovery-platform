import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { WatchlistContext } from "../context/WatchlistContext";

const MovieCard = ({ movie }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } =
    useContext(WatchlistContext);

  const alreadyAdded = isInWatchlist(movie.id);

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://placehold.co/500x750?text=No+Poster";

  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "N/A";

  const handleWatchlist = () => {
    if (alreadyAdded) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div className="col-6 col-md-4 col-lg-3 mb-4">
      <div className="card movie-card bg-dark text-white border-0">
        <img
          src={imageUrl}
          className="card-img-top movie-poster"
          alt={movie.title}
          loading="lazy"
        />

        <div className="card-body">
          <h5 className="card-title fw-bold">{movie.title}</h5>

          <div className="d-flex justify-content-between align-items-center">
            <span className="text-warning">
              ★ {Number(movie.vote_average).toFixed(1)}
            </span>

            <span className="text-secondary">{releaseYear}</span>
          </div>

          <Link
            to={`/movie/${movie.id}`}
            className="btn btn-outline-warning btn-sm w-100 mt-3"
          >
            View Details
          </Link>

          <button
            onClick={handleWatchlist}
            className={`btn btn-sm w-100 mt-2 ${
              alreadyAdded ? "btn-warning" : "btn-outline-light"
            }`}
          >
            {alreadyAdded ? "Remove from Watchlist" : "+ Add to Watchlist"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
