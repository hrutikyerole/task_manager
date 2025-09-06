// Import the core React library (needed to use JSX)
import React from 'react';

// Import ReactDOM's createRoot method for rendering React in the browser
import ReactDOM from 'react-dom/client';

// Import global CSS styles for the app
import './index.css';

// Import the main/root component of the app
import App from './App';

// Create a root React rendering target in the HTML DOM element with id='root'
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the <App /> component into the root element,
// and wrap it with <React.StrictMode> to help catch bugs in development
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
