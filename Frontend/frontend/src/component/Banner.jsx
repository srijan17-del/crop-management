import React, { useState, useEffect } from "react";
import "../css/Banner.css";

const images = [
  "/images/banner1.jpg",
  "/images/banner2.jpg",
  "/images/banner3.jpg",
  "/images/banner4.jpg",
  "/images/banner5.jpg",
  "/images/banner6.jpg",
];

const bannerTexts = [
  "Welcome to AgroConnect 🌱",
  "Empowering Farmers, Connecting Dealers",
  "Your Trusted Agricultural Partner",
  "Seamless Trade, Simplified Connections",
  "Join the Agro Revolution Today 🚜",
  "Grow, Trade, Succeed Together",
];

const subTexts = [
  "Bridging the gap between farmers and dealers",
  "Connecting you with the best opportunities",
  "Reliable and efficient trading platform",
  "Transforming agriculture for a better future",
  "Innovative solutions for your business needs",
  "Building a strong network in agriculture",
];

const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  // Automatically change banner image every 5 seconds
  useEffect(() => {
    const imageInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(imageInterval);
  }, []);

  // Automatically change banner text every 4 seconds
  useEffect(() => {
    const textInterval = setInterval(() => {
      setTextIndex((prevIndex) => (prevIndex + 1) % bannerTexts.length);
    }, 4000);

    return () => clearInterval(textInterval);
  }, []);

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${images[currentIndex]})`,
      }}
    >
      <div className="banner-text">
        <h1 className="main-text animate-text">{bannerTexts[textIndex]}</h1>
        <p className="sub-text animate-subtext">{subTexts[textIndex]}</p>
      </div>
    </div>
  );
};

export default Banner;
