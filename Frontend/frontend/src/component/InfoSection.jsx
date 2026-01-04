import React from "react";
import FeatureCard from "./FeatureCard";
import "../css/InfoSection.css";

const InfoSection = () => {
  return (
    <section id="features" className="info-section">
      <h2>Our Key Features</h2>
      <div className="feature-cards">
        <FeatureCard
          icon="🛒"
          title="Easy Product Listing"
          description="Effortless product listings for farmers."
        />
        <FeatureCard
          icon="🚜"
          title="Efficient Supply Chain"
          description="Streamlined processes for dealers."
        />
        <FeatureCard
          icon="💬"
          title="Instant Communication"
          description="Quick and easy communication platform."
        />
        <FeatureCard
          icon="📊"
          title="Analytics Dashboard"
          description="Detailed insights for better decision-making."
        />
      </div>
    </section>
  );
};

export default InfoSection;
