import React, { createContext, useEffect, useState } from "react";

export const WatchlistContext = createContext();

const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() => {
    const savedWatchlist = localStorage.getItem("watchlist");

    return savedWatchlist ? JSON.parse(savedWatchlist) : [];
  });

  // Save watchlist whenever it changes
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Add movie to watchlist
  const addToWatchlist = (movie) => {
    setWatchlist((previousWatchlist) => {
      const alreadyExists = previousWatchlist.some(
        (item) => item.id === movie.id,
      );

      if (alreadyExists) {
        return previousWatchlist;
      }

      return [...previousWatchlist, movie];
    });
  };

  // Remove movie from watchlist
  const removeFromWatchlist = (movieId) => {
    setWatchlist((previousWatchlist) =>
      previousWatchlist.filter((movie) => movie.id !== movieId),
    );
  };

  // Check whether movie exists
  const isInWatchlist = (movieId) => {
    return watchlist.some((movie) => movie.id === movieId);
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export default WatchlistProvider;
