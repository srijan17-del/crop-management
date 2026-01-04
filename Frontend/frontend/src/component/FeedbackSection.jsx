import React from "react";
import "../css/FeedbackSection.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

// Importing images from the assets folder
import reviewImage1 from "../assets/images/review1.jpg"; // Replace with actual image path
import reviewImage2 from "../assets/images/review2.jpg"; // Replace with actual image path
import reviewImage3 from "../assets/images/review3.jpg"; // Replace with actual image path
import reviewImage4 from "../assets/images/review4.jpg"; // Replace with actual image path
import reviewImage5 from "../assets/images/review5.jpg"; // Replace with actual image path

const FeedbackSection = () => {
  const reviews = [
    {
      name: "Mahesh Singh",
      role: "Agri Dealer, Uttar Pradesh",
      rating: 5,
      comment:
        "Highly recommend this platform! It’s a game changer in simplifying our connection with farmers.",
      photo: reviewImage3, // Using the imported image
    },
    {
      name: "Anita Sharma",
      role: "Farmer, Maharashtra",
      rating: 4,
      comment:
        "Great experience! Helped me connect with trusted dealers and get the best deals on seeds and fertilizers.",
      photo: reviewImage2, // Using the imported image
    },
    {
      name: "Abhishek Kumar",
      role: "Farmer, Bihar",
      rating: 5,
      comment:
        "Fantastic platform! Very user-friendly and reliable service. It has helped me connect with local dealers easily.",
      photo: reviewImage1, // Using the imported image
    },
    {
      name: "Sunita Patel",
      role: "Farmer, Gujarat",
      rating: 3,
      comment:
        "Good overall, but I would love to see more features soon like bulk orders or shipment tracking.",
      photo: reviewImage4, // Using the imported image
    },
    {
      name: "Vijay Reddy",
      role: "Farmer, Karnataka",
      rating: 4,
      comment:
        "Efficient service and quick support. Very satisfied with the user interface and ease of use.",
      photo: reviewImage5, // Using the imported image
    },
  ];

  return (
    <section className="feedback-section">
      <h2>What Our Customers Say</h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        shouldSwiperUpdate={true} // Ensures swiper updates only when necessary
      >
        {reviews.map((review, index) => (
          <SwiperSlide key={index}>
            <div className="review-card">
              <div className="review-header">
                <img
                  src={review.photo}
                  alt={review.name}
                  className="review-photo"
                  loading="lazy"
                />
                <div>
                  <h3>{review.name}</h3>
                  <p className="role">{review.role}</p>
                  <p className="rating">{"⭐️".repeat(review.rating)}</p>
                </div>
              </div>
              <p className="comment">"{review.comment}"</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default FeedbackSection;
