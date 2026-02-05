import React from 'react';
import Sidebar from '../components/Sidebar';

function Home() {
  return (
    <div className="home-container">
      <Sidebar />
      <main className="home-main">
        <h1>Welcome to the Home Page</h1>
        {/* Add home page content here */}
      </main>
    </div>
  );
}

export default Home;