import React, { createContext, useContext } from "react";

/*
1. What is prop drilling?

Prop drilling refers to the pattern in React where data (props) from a parent component is passed down through multiple layers of intermediate components that do not actually use it, just to reach a deeply-nested child component that needs it.
  

Why it happens & How we use it

Why it happens: When a piece of data or state is managed at a higher-level component but a child far down the tree needs that data, developers often pass it via props through each level because that’s the default React flow.


When prop drilling is OK & When to avoid

OK: If the tree is shallow, the prop pass is limited, and components are simple.

Avoid (or use alternatives): If you’re passing through many layers, intermediate components become cluttered, the data flow becomes hard to track and maintain. In such cases consider using Redux, MobX, or React’s React Context API to simplify.

2. What is Context API?

The Context API is a built-in React feature that allows you to share data (state or values) across many components without having to pass props through each layer of the component tree.

Why we use it

To avoid prop-drilling, where you have to pass props through intermediate components that don’t actually use them. 

To provide “global” or widely-used data (such as theme settings, user authentication, locale) to many nested components without cumbersome prop chains.
  
3. provider & consumer:

Provider (<MyContext.Provider>) is a component that you use to wrap around parts of your component tree and supply a value for the context. 

Consumer (<MyContext.Consumer> or using useContext(MyContext)) is how a nested component accesses that value you provided.

Why we use provider & consumer:

To avoid prop-drilling: instead of passing props through many layers, Provider supplies the value once and Consumer picks it up anywhere below in the tree. 

To share data (theme, user, locale, etc) across many components without manually passing props at each level.

5. useContext Hook:

useContext is a React Hook that lets you read and subscribe to context from your component. 
Syntax:

const value = useContext(MyContext);

where MyContext was created via React.createContext().


Why we use useContext in React:

To avoid prop-drilling: enabling you to pass data through component tree without manually passing props through every single level. 

To allow any descendant component to access shared data (like theme, user auth status, preferences) without having parent components pass down props just to forward them

*/

//-------------------------------------------------------------------------

const ThemeContext = createContext();

const Products = () => {
  const theme = useContext(ThemeContext);
  return (
    <div>
      <p> Products Component</p>
      <button
        style={{
          border: theme === "light" ? "2px solid black" : "none",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};
const Catagerioes = () => {
  return (
    <div>
      <h2>Catagerioes Component</h2>
      <Products />
    </div>
  );
};

const Home = () => {
  const theme = "light"; //"light or "dark

  return (
    <div>
      <NavBar />

      <ThemeContext value={theme}>
        <Catagerioes />
      </ThemeContext>
    </div>
  );
};
const NavBar = () => {
  return (
    <div>
      <h1> NavBar Component</h1>
    </div>
  );
};
//---------------------------------------------------

// Done by me

// const ThemeContext = createContext();
// const Products = () => {
//   const theme = useContext(ThemeContext);

//   return (
//     <div>
//       <p> Products Component</p>
//       <button
//         style={{ border: theme === "light" ? "2px solid black " : "none" }}
//       >
//         Add to cart
//       </button>
//     </div>
//   );
// };
// const Catagerioes = () => {
//   return (
//     <div>
//       <h2>Catagerioes Component</h2>
//       <Products />
//     </div>
//   );
// };

// const Home = () => {
//   const theme = "light";
//   return (
//     <div>
//       <NavBar />

//       <ThemeContext.Provider value={theme}>
//         <Catagerioes />
//       </ThemeContext.Provider>
//     </div>
//   );
// };

// const NavBar = () => {
//   return (
//     <div>
//       <h1> NavBar Component</h1>
//     </div>
//   );
// };

export default Home;
