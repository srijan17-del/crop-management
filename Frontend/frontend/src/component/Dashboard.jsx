// import React, { useState, useEffect } from "react";
// import "../css/Dashboard.css";
// import Modal from "react-modal";

// import dashboardImage1 from "../assets/img.jpg"; // Adjust the path as necessary
// import dashboardImage2 from "../assets/img2.jpeg"; // Add more images as needed
// import dashboardImage3 from "../assets/img3.jpg"; // Add more images as needed
// import LoginModal from "./LoginModal"; // Import the new LoginModal component
// import RegisterModal from "./RegisterModal";
// import { Toaster } from "react-hot-toast";

// Modal.setAppElement("#root");

// const images = [dashboardImage1, dashboardImage2, dashboardImage3]; // Array of images

// const Dashboard = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isRegistering, setIsRegistering] = useState(false);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   const handleLoginClick = () => {
//     setIsModalOpen(true);
//     setIsRegistering(false);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     // console.log(isModalOpen);
//   };

//   const switchToRegister = () => {
//     setIsRegistering(true); // Switch to register modal
//   };

//   //   useEffect(() => {
//   //     const interval = setInterval(() => {
//   //       setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
//   //     }, 2000); // Change image every 2 seconds

//   //     return () => clearInterval(interval); // Cleanup on unmount
//   //   }, []);

//   return (
//     <div>
//       <Toaster></Toaster>
//       <div className="dashboard">
//         <div className="image-container">
//           <img
//             src={images[currentImageIndex]}
//             alt="Dashboard"
//             className="dashboard-image"
//           />
//           <div className="overlay-text">
//             <h3>Welcome to the Crop Deal System</h3>
//             <button className="login-button" onClick={handleLoginClick}>
//               Login
//             </button>
//           </div>
//           <LoginModal
//             isOpen={isModalOpen && !isRegistering}
//             onRequestClose={closeModal}
//             onSwitchToRegister={switchToRegister}
//           />
//           <RegisterModal
//             isOpen={isModalOpen && isRegistering}
//             onRequestClose={closeModal}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
