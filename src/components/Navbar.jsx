import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black sticky-top">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-3 text-warning" to="/">
          MovieHub
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#movieNavbar"
          aria-controls="movieNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="movieNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active text-warning" : ""}`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/search"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active text-warning" : ""}`
                }
              >
                Explore Movies
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/watchlist"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active text-warning" : ""}`
                }
              >
                My Watchlist
              </NavLink>
            </li>

            <li className="nav-item">
              <Link
                to="/search"
                className="btn btn-warning btn-sm px-4 mt-2 mt-lg-0"
              >
                Discover Movies
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
