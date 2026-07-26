// src/components/Profile.jsx
import React from 'react';

const Profile = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h2>User Profile</h2>
      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', maxWidth: '500px' }}>
        <img
          src="https://via.placeholder.com/150"
          alt="User Avatar"
          style={{ borderRadius: '50%', width: '150px', height: '150px', objectFit: 'cover', border: '4px solid #f0f0f0' }}
        />
        <div>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}><strong>Name:</strong> Umaima Yaseen</p>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}><strong>Email:</strong> umaima.yaseen@example.com</p>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}><strong>Membership:</strong> Premium User</p>
          <button style={{ marginTop: '1rem', padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit Profile</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;