import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { WatchlistContext } from "../context/WatchlistContext";
import MovieCard from "../components/MovieCard";

const Watchlist = () => {
  const { watchlist } = useContext(WatchlistContext);

  return (
    <div className="container py-5">
      <h2 className="text-white mb-4">My Watchlist</h2>

      {watchlist.length === 0 ? (
        <div className="empty-watchlist text-center text-white">
          <h4>Your watchlist is empty</h4>
          <p className="text-secondary">
            Start adding movies to your watchlist!
          </p>

          <Link to="/search" className="btn btn-warning">
            Explore Movies
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {watchlist.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;