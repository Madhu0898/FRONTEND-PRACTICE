import React, { use, useEffect, useState } from "react";

// /*
//   1. What is useEffect?
//   The useEffect hook is one of the most powerful and commonly used hooks in React.
//   It allows you to perform side effects in functional components, replacing lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount from class components.
//   side Effect: interactions with the outside world from React components, such as fetching data from an API, updating the DOM, setting up subscriptions, and cleaning up resources.
//   useEffect is executed after the render is committed to the screen. (after Mounting)

//   2. Signature of useEffect:

//   useEffect(callback fn, dependencyList(array))
//   useEffect(()=>{},[])

//   3. Dependency Array:

// It helps control when side-effects run.
// If you omit it, effect runs on every render; if you pass [] (empty array), it runs once on mount; if you pass dependencies, it runs when those change.

//   4. Working of useEffect in updating/ unmounting phase:

// Working of useEffect in the Updating Phase:

// What happens:

// When a component’s props or state change, useEffect with dependencies runs again if any dependency value changed since the last render.

// Before running the effect again, React first runs the cleanup function from the previous effect (if provided) with the old props/state. Then it runs the setup code of the new effect.

// Working of useEffect in the Unmounting Phase:

// What happens:

// When the component is removed from the UI (unmounted), React runs the cleanup function of useEffect one last time.
//
// cleanup function prevent memory leaks by cleaning up timers, subscriptions, event listeners etc when the component is removed or effect resets.
//*/

// const App = () => {
//   const [count, setCount] = useState(10);
//   const [age, setAge] = useState(10);

//   // Updating Phase: Dependency Array plays a crucial role in each render.
//   useEffect(() => {
//     console.log("Count is Changed");
//   }, [count]);
//   useEffect(() => {
//     console.log("Age is Changed");
//   }, [age]);
//   useEffect(() => {
//     console.log("Age or Count is Changed");
//   }, [age, count]);

//   // Unmounting Phase: Cleanup function inside useEffect

//   // useEffect(() => {
//   //   return () => {
//   //     <p>Component Unmounted</p>;
//   //   };
//   // });

//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <h1>Age: {age}</h1>
//       <h1></h1>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <button onClick={() => setAge(age + 1)}>Increment Age</button>
//       {/* <button onClick={unmount}>Unmount</button> */}
//     </div>
//   );
// };

const App = () => {
  useEffect(() => {
    console.log("component mounted");
    return () => {
      console.log("inside cleanup function");
    };
  }, []);
  return (
    <div>
      <p>App component</p>
    </div>
  );
};

export default App;
