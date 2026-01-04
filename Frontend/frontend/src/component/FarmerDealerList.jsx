import React, { useState, useEffect } from 'react';
import { Shimmer, ShimmerCard, ShimmerText } from './Shimmer';
import './FarmerDealerList.css';

const FarmerDealerList = () => {
  const [loading, setLoading] = useState(true);
  const [farmers, setFarmers] = useState([]);

  // Simulating API call
  useEffect(() => {
    setTimeout(() => {
      setFarmers([
        { id: 1, name: 'Farmer John', location: 'Bangalore' },
        { id: 2, name: 'Farmer Jane', location: 'Hyderabad' },
        { id: 3, name: 'Farmer Smith', location: 'Delhi' },
      ]);
      setLoading(false);
    }, 2000); // Simulated loading time (2 seconds)
  }, []);

  return (
    <div className="farmer-dealer-list">
      {loading ? (
        <>
          <ShimmerCard />
          <ShimmerCard />
          <ShimmerCard />
          <ShimmerText />
        </>
      ) : (
        <div className="farmers">
          {farmers.map((farmer) => (
            <div className="farmer-card" key={farmer.id}>
              <h3>{farmer.name}</h3>
              <p>{farmer.location}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmerDealerList;
