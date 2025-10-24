import React from "react";
import logo from '../assets/logo.jpg'

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img
            src={logo}
            alt="Logo"
            className="logo"
          />
          <div className="logo-text">
            <h4>Sunrise</h4>
            <br />
            <h6>School</h6>
          </div>
        </a>

        {/* Mobile toggle button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu items */}
        <div className="collapse navbar-collapse justify-content-center" id="navbarMenu">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Faculty</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Admission</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Vision</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Subjects</a>
            </li>
          </ul>
        </div>

        {/* Apply Now button */}
        <div className="button">
        <a href="#" className="btn apply-btn ms-auto">
          Apply Now
        </a></div>
      </div>
    </nav>
  );
};

export default Navbar;
