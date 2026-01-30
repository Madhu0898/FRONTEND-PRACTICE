import React from "react";

import { useState, useEffect } from "react";

const StateMgm = () => {
  const [City, setCity] = useState("Hyderabad");
  // console.log(City);

  setCity("Banglore");
  console.log(City);

  return <div>I am Livinig in {City}</div>;
};

//------------------------------------------------------------------------------------

// Counter Appliction :
// const Counter = () => {
//   const [count, setCount] = useState(0);

//   const increment = () => {
//     setCount(count + 1);
//   };

//   const decrement = () => {
//     setCount(count - 1);
//   };

//   const reset = () => {
//     setCount(0);
//   };

//   return (
//     <div>
//       <p> Count : {count}</p>
//       <button onClick={increment}> Increment</button>
//       <button onClick={decrement}> Decrement</button>
//       <button onClick={reset}> Reset</button>
//     </div>
//   );
// };

export default StateMgm;

// export default Counter;
