import React, { useState, useCallback } from "react";

/*

1. What is useCallback?
usecallback is a React hook using for caching functions across multiple renders
The useCallback hook is a built-in React hook that returns a memoized version of a callback function. It is used to optimize performance by preventing unnecessary re-creations of functions on every render. This is particularly useful when passing callbacks to child components that rely on reference equality to avoid unnecessary renders.

2. When to use useCallback?
    You should use useCallback when you have a function that is passed as a prop to child components, and you want to prevent those child components from re-rendering unnecessarily. This is especially important when the child components are wrapped in React.memo or when they depend on the reference of the function for optimization.

3. SIgnature of useCallback:

 useCallback(callbackFun, dependencies(Array))

 useCallback(()=>{},[])

 usecallback takes two arguments:
 1. callback: The function you want to memoize.
 2. dependencies: An array of dependencies that determine when the callback should be re-created. If any of the dependencies change, the callback will be re-created; otherwise, the same instance will be returned.


4. What is useMemo:
  useMemo is a React Hook that memoizes a computed value so the computation is only re-run when its dependency list changes—this helps skip expensive recalculations and improves performance in scenarios like filtering large lists or heavy computations.


5. Why use useMemo (for performance Improvement):

To avoid expensive recalculations on every render when the inputs haven’t changed. 
To help prevent unnecessary child-component re-renders by keeping object/array references stable so memoized children don’t re-render.  

6.  useMemo Syntax :

 const memoizedValue = useMemo(
  () => computeExpensiveValue(a, b),   // function to compute
  [a, b]                                // dependency list
 );


 computeExpensiveValue(a, b) is only called when a or b changes.
 memoizedValue keeps the previous result when dependencies are the same.


*/
const refs = [];
const UseCallback = () => {
  const [count, setCount] = useState(0);

  //   const increment = () => {
  //     setCount(count + 1);
  //   };

  const increment = useCallback(() => {
    setCount((count) => count + 1);
    // setCount(count + 1);
  }, [count < 2 ? 0 : count]);

  refs.push(increment);
  if (refs.length === 3) {
    console.log(refs[0] === refs[1]);
    console.log(refs[0] === refs[2]);
  }

  return (
    <div>
      Use-Callback
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment Count</button>
    </div>
  );
};

export default UseCallback;
