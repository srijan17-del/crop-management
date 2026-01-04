import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Banner from "./Banner";
import InfoSection from "./InfoSection";
import VideoSection from "./VideoSection";
import AboutSection from "./AboutSection";
import Footer from "./Footer";
import Modal from "./Modal";
import ChatBot from "./ChatBot";
import FeedbackSection from "./FeedbackSection";

const Root = () => {
  const [showModal, setShowModal] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [modalType, setModalType] = useState("login"); // Track login/signup state

  const openModal = (type) => {
    setModalType(type); // Set modalType based on the button clicked
    setShowModal(true); // Show the modal
  };

  const closeModal = () => setShowModal(false);

  // Trigger entrance animation after page load
  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 200);
  }, []);

  // Function to toggle between Login and Signup
  const toggleForm = () => {
    setModalType(modalType === "login" ? "signup" : "login");
  };

  return (
    <div className={`page-container ${isLoaded ? "loaded" : ""}`}>
      <Navbar openModal={openModal} />
      <Banner />
      <div className="section">
        <InfoSection />
      </div>
      <div className="section">
        <VideoSection />
      </div>
      <div>
        <FeedbackSection />
      </div>
      <div className="section">
        <AboutSection />
      </div>
      <Footer />
      {showModal && (
        <Modal
          closeModal={closeModal}
          modalType={modalType}
          toggleForm={toggleForm} // Pass toggleForm to Modal
        />
      )}
      <ChatBot /> {/* Add the ChatBot component here */}
    </div>
  );
};

export default Root;
