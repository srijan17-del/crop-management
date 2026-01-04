// Dealer.js
// import React from 'react';
import CropDealer from "./CropDealer";
import "../css/Dealer.css";
import { useDispatch } from "react-redux";
import { logout } from "../slice/loginSlice";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import NavbarDealer from "./NavbarDealer";
import "../css/Navbar.css";
import dashboardImage1 from "../assets/img.jpg"; // Adjust the path as necessary
import dashboardImage2 from "../assets/img2.jpeg"; // Add more images as needed
import dashboardImage3 from "../assets/img3.jpg"; // Add more images as needed
import Footer from "./Footer";
function Dealer() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.login.Data);
  const images = [dashboardImage1, dashboardImage2, dashboardImage3];
  const [currentImageIndex, setCurrentImageIndex] = useState(2);
  return (
    <>
      <NavbarDealer></NavbarDealer>
      <div className="dealer-body">
        <img
          src={images[currentImageIndex]}
          alt="Dashboard"
          className="backgroundHome-image"
        />

        <div className="dealer-dashboard">
          <div className="dealer-purchase">
            <p className="title">
              Welcome, {data.name}! Here you can purchase crops.
            </p>
            {/* Add more functionality specific to dealers here */}
            <CropDealer />
          </div>
          <Footer></Footer>
        </div>
      </div>
    </>
  );
}

export default Dealer;
