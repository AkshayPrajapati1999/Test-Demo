import React from 'react';
import NameDisplay from '../components/NameDisplay';

/**
 * Home page component.
 *
 * @returns {JSX.Element} The Home page element.
 */
const Home = () => {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <NameDisplay name="Akshay" />
    </div>
  );
};

export default Home;