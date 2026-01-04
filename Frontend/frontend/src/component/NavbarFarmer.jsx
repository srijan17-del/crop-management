import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../css/Navbar.css";
import { useDispatch } from "react-redux";
import { logout } from "../slice/loginSlice";

const NavbarDealer = ({ openModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const [showConfirmPopup, setShowConfirmPopup] = useState(false); // State for confirmation popup
  const navigate = useNavigate();
  // Toggle the mobile menu
  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  const handleLogout = () => {
    navigate("/");
    dispatch(logout());
    toast.success("Logout successful");
  };

  return (
    <>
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
          <NavLink to="/farmer">Home</NavLink>

          <NavLink to="/settingFarmer">Profile</NavLink>

          <a onClick={() => setShowConfirmPopup(true)}>Logout</a>

          {/* <button className="btn btn-login" onClick={() => openModal("login")}>
          Login
        </button>
        <button className="btn btn-signup" onClick={() => openModal("signup")}>
          Signup
        </button> */}
        </nav>

        {/* Overlay for Mobile Menu */}
        {isMenuOpen && <div className="overlay" onClick={toggleMenu}></div>}
      </header>
      {/* Confirmation Popup */}
      {showConfirmPopup && (
        <div className="confirm-popup">
          <div className="popup-content">
            <h4>Are you sure you want to Log out?</h4>
            <button onClick={handleLogout}>Yes</button>
            <button onClick={() => setShowConfirmPopup(false)}>No</button>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarDealer;
