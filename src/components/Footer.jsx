import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="movie-footer mt-auto">
      <div className="container py-5">
        <div className="row g-4">
          {/* Brand */}
          <div className="col-md-5">
            <h3 className="text-warning fw-bold">MovieHub</h3>

            <p className="text-secondary mt-3">
              Discover movies, explore trending titles, and create your personal
              movie watchlist.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3">
            <h5 className="text-white mb-3">Quick Links</h5>

            <ul className="list-unstyled footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/search">Explore Movies</Link>
              </li>

              <li>
                <Link to="/watchlist">My Watchlist</Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="col-md-4">
            <h5 className="text-white mb-3">About MovieHub</h5>

            <p className="text-secondary">
              A movie discovery platform built with React.js, Bootstrap and TMDB
              API.
            </p>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between gap-2">
          <p className="text-secondary mb-0">
            © {new Date().getFullYear()} MovieHub. All rights reserved.
          </p>

          <p className="text-secondary mb-0">Powered by TMDB API</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
