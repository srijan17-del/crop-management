import React, { useState } from "react";
import "../css/Modal.css";
import { FaUser, FaLock, FaEnvelope, FaTimes } from "react-icons/fa";
import axios from "axios"; // Import Axios
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../slice/loginSlice";

const Modal = ({ closeModal, modalType, toggleForm }) => {
  const [form, setForm] = useState({
    role: "",
    name: "",
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Close Modal on Overlay Click
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal();
    }
  };

  // Prevent click inside the modal from closing it
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(form);

    try {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic regex for email validation
      if (!emailPattern.test(form.email)) {
        toast.error("Please enter a valid email address.");
        return;
      }
      const url =
        modalType === "signup"
          ? "http://localhost:8091/api/user/register"
          : "http://localhost:8091/api/user/login";
      const response = await axios.post(url, form);
      console.log(response.data); // Handle success response

      // Show success message
      toast.success(
        modalType === "signup" ? "Signup successful!" : "Login successful!"
      );
      const userDetailsResponse = await axios.get(
        `http://localhost:8091/api/user/getUser/${form.email}`
      );
      console.log(userDetailsResponse.data);
      const { Data, Token } = response.data;

      if (form.role === "farmer" && modalType === "login") {
        navigate("/farmer");
        dispatch(
          loginSuccess({ Data, Token, userDetails: userDetailsResponse.data })
        );
      } else if (form.role === "dealer" && modalType === "login") {
        navigate("/dealer");
        dispatch(
          loginSuccess({ Data, Token, userDetails: userDetailsResponse.data })
        );
      }
      // Clear the form state
      setForm({
        role: "",
        name: "",
        email: "",
        password: "",
      });
      closeModal();
    } catch (error) {
      console.error("API error:", error);
      if (error.response.data.message == undefined) {
        toast.error(error.response.data.password);
        console.log(error.response.data.password);
      } else toast.error(error.response.data.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-container" onClick={handleModalClick}>
        {/* Close Button */}
        <div className="close-btn-container">
          <button className="close-btn" onClick={closeModal}>
            <FaTimes />
          </button>
        </div>

        {/* Modal Header */}
        <div className="modal-header">
          <h2>
            {modalType === "login"
              ? "Login to Your Account"
              : "Create a New Account"}
          </h2>
          <p>
            {modalType === "login"
              ? "Welcome back! Please login."
              : "Join us and get started!"}
          </p>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                value={form.name}
                className="modal-input"
                placeholder="Username"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required={modalType === "signup"}
              />
            </div>

            {/* Email Input (Only for Signup and Login) */}
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                value={form.email}
                className="modal-input"
                placeholder="Email"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />
              <input
                type="password"
                value={form.password}
                className="modal-input"
                placeholder="Password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <div className="input-group">
              <select
                className="modal-input role-select"
                id="role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              >
                <option value="" disabled>
                  Select a Role
                </option>
                <option value="farmer">Farmer</option>
                <option value="dealer">Dealer</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">
              {modalType === "login" ? "Login" : "Signup"}
            </button>
          </form>

          <div className="toggle-section">
            <p>
              {modalType === "login"
                ? "Don't have an account?"
                : "Already have an account?"}
            </p>
            <button className="toggle-btn" onClick={toggleForm}>
              {modalType === "login" ? "Switch to Signup" : "Switch to Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
