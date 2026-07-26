// src/components/Home.jsx
import React from 'react';

const Home = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Welcome to your Tracker Dashboard!</h2>
      <p>This is where you'll see your tracking information.</p>
      {/* Yahan aap tracking items ko display karne ke liye logic add kar sakti hain */}
      <div style={{ border: '1px solid #ccc', padding: '1rem', marginTop: '1rem' }}>
        <p>Example Tracking Item: Workout - 30 minutes</p>
      </div>
    </div>
  );
};

export default Home;