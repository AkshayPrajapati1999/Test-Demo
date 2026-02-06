import React from 'react';

/**
 * A simple React functional component that displays a given name.
 *
 * @param {Object} props
 * @param {string} props.name - The name to be displayed.
 * @returns {JSX.Element} A JSX element containing the name.
 */
const NameDisplay = ({ name }) => {
  if (!name) {
    return <div>No name provided.</div>;
  }

  return <div>Hello, {name}!</div>;
};

export default NameDisplay;