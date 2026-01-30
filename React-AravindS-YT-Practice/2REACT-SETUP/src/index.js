import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

const heading = React.createElement(
  "p",
  { id: "title", style: { color: "red" } },
  "Welcome to React"
);

const app = document.getElementById("app");
const root = ReactDOM.createRoot(app);
root.render(heading);

// React + ReactDOM + Our Code = Bundle.js

// WHAT are Webpack and CSS Loaders?
// Webpack - Definition:
// Webpack is a module bundler for JavaScript applications. It takes all your separate files (JS, CSS, images, etc.) and bundles them together for the browser.

// CSS Loaders - Definition:
// CSS Loaders are Webpack plugins that process and handle CSS files in your JavaScript applications. They tell Webpack how to deal with import './styles.css' statements.

// WHY Use Webpack and CSS Loaders in React?
// Problems Without Webpack:

// <!-- Old approach - manual file management -->
// <head>
//   <link rel="stylesheet" href="styles.css">
//   <link rel="stylesheet" href="components.css">
//   <link rel="stylesheet" href="utils.css">
//   <!-- Have to manually manage dependencies and order -->
// </head>
// <body>
//   <script src="component1.js"></script>
//   <script src="component2.js"></script>
//   <script src="app.js"></script>
//   <!-- Script order matters! -->
// </body>

//--------------------------

// Benefits with Webpack & CSS Loaders:
// 1. Dependency Management

// javascript
// // Webpack figures out dependencies automatically
// import React from 'react';
// import './Button.css';        // CSS Loader processes this
// import './App.css';           // And this
// import Button from './Button'; // And this component
// 2. Optimization

// Combines multiple CSS files into one

// Minifies and compresses code

// Removes unused CSS

// 3. Development Experience

// Hot reloading (see changes instantly)

// Error reporting

// Source maps for debugging

//---------------------------

// 🔥 How This Works in REACT
// WHAT Create React App Hides From You
// The Magic Behind create-react-app:
// When you run:

// bash
// npx create-react-app my-app
// cd my-app
// npm start
// React secretly sets up Webpack with:

// CSS Loaders

// Babel (JSX transformer)

// Development server

// Hot reloading

// All configured for you!
