// import React, { useState } from "react";
// import "../css/Login.css"; // Import the external CSS file for styling
// import NavbarHome from "./NavbarHome";
// import "../css/Navbar.css";

// function Login() {
//   const [isLoginModalOpen, setLoginModalOpen] = useState(false);
//   const [isSignupModalOpen, setSignupModalOpen] = useState(false);

//   // Open/Close login modal
//   const toggleLoginModal = () => setLoginModalOpen(!isLoginModalOpen);

//   // Open/Close signup modal
//   const toggleSignupModal = () => setSignupModalOpen(!isSignupModalOpen);
//   return (
//     <>
//       <NavbarHome
//         onLoginClick={toggleLoginModal}
//         onSignupClick={toggleSignupModal}
//       />

//       {/* Login Modal */}
//       {isLoginModalOpen && (
//         <div className="modal-overlay" onClick={toggleLoginModal}>
//           <div className="modal" onClick={(e) => e.stopPropagation()}>
//             <button className="close-btn" onClick={toggleLoginModal}>
//               X
//             </button>
//             <h2>Login</h2>
//             <form className="login-form">
//               <input type="text" placeholder="Username" required />
//               <input type="email" placeholder="Email" required />
//               <input type="password" placeholder="Password" required />
//               <select>
//                 <option value="farmer">Farmer</option>
//                 <option value="dealer">Dealer</option>
//               </select>
//               <button type="submit">Login</button>
//             </form>
//             <p>
//               Don't have an account?{" "}
//               <button onClick={toggleSignupModal}>Register here</button>
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Signup Modal */}
//       {isSignupModalOpen && (
//         <div className="modal-overlay" onClick={toggleSignupModal}>
//           <div className="modal" onClick={(e) => e.stopPropagation()}>
//             <button className="close-btn" onClick={toggleSignupModal}>
//               X
//             </button>
//             <h2>Sign Up</h2>
//             <form className="signup-form">
//               <input type="text" placeholder="Username" required />
//               <input type="email" placeholder="Email" required />
//               <input type="password" placeholder="Password" required />
//               <select>
//                 <option value="farmer">Farmer</option>
//                 <option value="dealer">Dealer</option>
//               </select>
//               <button type="submit">Sign Up</button>
//             </form>
//           </div>
//         </div>
//       )}
//       <div className="home-container">
//         {/* Header Section */}
//         <header className="home-header">
//           <h1 className="home-title">Welcome to Our Website!</h1>
//           <p className="home-subtitle">
//             We're glad to have you here. Explore and enjoy our services!
//           </p>
//           {/* <div className="cta-buttons">
//             <a href="/login" className="cta-btn">
//               Login
//             </a>
//             <a href="/signup" className="cta-btn cta-btn-signup">
//               Sign Up
//             </a>
//           </div> */}
//         </header>

//         {/* Features Section */}
//         <section className="features">
//           <h2 className="section-title">Our Features</h2>
//           <div className="feature-cards">
//             <div className="feature-card">
//               <i className="fas fa-shield-alt feature-icon"></i>
//               <h3>Fast & Secure</h3>
//               <p>
//                 Experience blazing-fast performance with top-notch security to
//                 keep your data safe.
//               </p>
//             </div>
//             <div className="feature-card">
//               <i className="fas fa-headset feature-icon"></i>
//               <h3>Reliable Support</h3>
//               <p>
//                 Our support team is available 24/7 to help you with any issues
//                 or questions.
//               </p>
//             </div>
//             <div className="feature-card">
//               <i className="fas fa-th-large feature-icon"></i>
//               <h3>Easy Access</h3>
//               <p>
//                 Get access to all features with an easy-to-use interface. Enjoy
//                 seamless navigation!
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Footer Section */}
//         <footer className="home-footer">
//           <p>© 2024 Your Company. All Rights Reserved.</p>
//         </footer>
//       </div>
//     </>
//   );
// }

// export default Login;
