import React, { useEffect, useState } from "react";

// import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import { searchMovies, getMovieGenres } from "../services/movieService";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  const [selectedGenre, setSelectedGenre] = useState("all");
  const [sortBy, setSortBy] = useState("popularity");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Fetch available genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genreData = await getMovieGenres();
        setGenres(genreData);
      } catch (error) {
        console.error("Genre loading error:", error);
      }
    };

    fetchGenres();
  }, []);

  // Search movies when query or page changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setMovies([]);
      setTotalPages(0);
      setTotalResults(0);
      setHasSearched(false);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await searchMovies(
          searchQuery,
          currentPage,
          controller.signal,
        );

        setMovies(response.results);
        setTotalPages(response.total_pages);
        setTotalResults(response.total_results);
        setHasSearched(true);
      } catch (error) {
        if (error.code === "ERR_CANCELED") {
          return;
        }

        console.error("Search error:", error);
        setError("Unable to search movies. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery, currentPage]);

  // Reset page when search changes
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
    setSelectedGenre("all");
  };

  // Filter movies by genre
  const filteredMovies =
    selectedGenre === "all"
      ? movies
      : movies.filter((movie) =>
          movie.genre_ids?.includes(Number(selectedGenre)),
        );

  // Sort filtered movies
  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortBy === "rating") {
      return b.vote_average - a.vote_average;
    }

    if (sortBy === "release_date") {
      return new Date(b.release_date || 0) - new Date(a.release_date || 0);
    }

    return b.popularity - a.popularity;
  });

  // Change page
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="search-page">
      {/* <Navbar /> */}

      <div className="container py-5">
        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="text-white fw-bold">Discover Movies</h1>

          <p className="text-secondary">
            Search, filter and explore your favourite movies.
          </p>
        </div>

        {/* Search Input */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-8 col-lg-6">
            <input
              type="text"
              className="form-control form-control-lg bg-dark text-white border-secondary"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        {/* Filters */}
        {hasSearched && (
          <div className="row g-3 mb-4">
            {/* Genre Filter */}
            <div className="col-md-6">
              <label className="form-label text-white">Filter by Genre</label>

              <select
                className="form-select bg-dark text-white border-secondary"
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
              >
                <option value="all">All Genres</option>

                {genres.map((genre) => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}
            <div className="col-md-6">
              <label className="form-label text-white">Sort By</label>

              <select
                className="form-select bg-dark text-white border-secondary"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popularity">Popularity</option>

                <option value="rating">Highest Rating</option>

                <option value="release_date">Newest Release</option>
              </select>
            </div>
          </div>
        )}

        {/* Results Count */}
        {hasSearched && !loading && !error && (
          <p className="text-secondary mb-4">
            Found {totalResults} movies | Showing {sortedMovies.length} on this
            page
          </p>
        )}

        {/* Loading */}
        {loading && <Loader message="Searching movies..." />}

        {/* Error */}
        {!loading && error && <ErrorMessage message={error} />}

        {/* Movie Results */}
        {!loading && !error && sortedMovies.length > 0 && (
          <div className="row">
            {sortedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && hasSearched && sortedMovies.length === 0 && (
          <div className="text-center text-white py-5">
            <h4>No Movies Found</h4>

            <p className="text-secondary">
              Try another search or select a different genre.
            </p>
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && hasSearched && totalPages > 1 && (
          <div className="d-flex justify-content-center align-items-center gap-3 mt-5">
            <button
              className="btn btn-outline-warning"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </button>

            <span className="text-white">
              Page {currentPage} of {totalPages}
            </span>

            <button
              className="btn btn-outline-warning"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}

        {/* Initial State */}
        {!searchQuery && (
          <div className="text-center text-secondary py-4">
            <h5>Start Exploring!</h5>

            <p>Enter a movie name to discover your favourite movies.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
