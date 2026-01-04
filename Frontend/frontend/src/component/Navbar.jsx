import React, { useState } from "react";
import "../css/Navbar.css";

const Navbar = ({ openModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle the mobile menu
  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  return (
    <header className="navbar">
      <div className="navbar-logo">
        🌾 <span>AgroConnect</span>
      </div>

      {/* Hamburger Icon */}
      <div
        className={`hamburger ${isMenuOpen ? "active" : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle Menu"
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Navbar Links */}
      <nav className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
        <button className="btn btn-login" onClick={() => openModal("login")}>
          Login
        </button>
        <button className="btn btn-signup" onClick={() => openModal("signup")}>
          Signup
        </button>
      </nav>

      {/* Overlay for Mobile Menu */}
      {isMenuOpen && <div className="overlay" onClick={toggleMenu}></div>}
    </header>
  );
};

export default Navbar;
