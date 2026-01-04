import React from "react";
import "../css/VideoSection.css"; // Ensure correct path to CSS

// List of video objects with title and video paths
const videos = [
  {
    title: "Introduction to AgroConnect Agriculture",
    src: "/videos/intro.mp4",
  },
  {
    title: "Farmer Dealer Management Overview",
    src: "/videos/demo.mp4",
  },
  {
    title: "Best Farming Practices By Farmer",
    src: "/videos/guide.mp4",
  },
  // {
  //   title: "Sustainable Agriculture Practices",
  //   src: "/videos/far.mp4",
  // },
];

const VideoSection = () => {
  return (
    <div className="video-section">
      <h2>Watch Our Videos</h2>
      <div className="video-grid">
        {videos.map((video, index) => (
          <div key={index} className="video-card">
            <h3>{video.title}</h3>
            <div className="video-wrapper">
              <video
                className="video-element"
                controls
                autoPlay
                muted
                loop // Ensures the video plays in a loop
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoSection;
