import React, { useState } from "react";
import ReactDOM from "react-dom/client";

const root = ReactDOM.createRoot(document.getElementById("root"));

/*

1. What are hooks?
  Hooks in React are plain JS special functions.
  Hooks can only be called inside another JS function.
  Every Hook  should start with "use" prefix.
  Every Hook is used to achieve a functionality. 

  Eg: useState is  used to the achieve  state of a functional component.
  Eg: useEffect is used to Execute the side Effects like what should be executd after mounting, how to write cleanup functions, what should be executed after updating 
  Eg: useRef is used to keep a memory refference constantly across the multiple re-renders.
  Eg: useReducer is used to manage complex state logic in a functional component.
  Eg: useCallback is used to memoize the functions.
  Eg: useMemo is used to memoize the  expensive computations.
  Eg: useContext is used to consume the data from the context API.


2. What is state?

  state is any datatype num or string or object or any datatype. That changes overtime, That data can be due to user interactions, it can be Clicking, swiping or Scrolling that the value of the state will changes we can call it a state.


3. What is usestate?

  useState is a function it will take initial state as parameter and it will return an array of two elements. 

  useState is  used to  achieve the  state of a functional component.

  
Syntax :

 [setValue, setState]=useState(initialvalue)

 setState(newState) is used to update the state.
 setState doesn't do deep comparision it only do Shallow Comparision.

4. Primitive & Non Primitive States

 setState doesn't do deep comparision(Primitive) it only do Shallow Comparision(Non Primitive).

5. Asynchronous nature of setState:

Note: React's setState function is designed to be asynchronous to optimize performance by batching multiple state updates together. This means that when you call setState, the state change may not happen immediately. Instead, React waits for a short period to see if there are other state updates that can be processed together in a single re-render. This batching helps reduce the number of renders and improves the overall efficiency of the application.      


Pure Functions:
Given the Same input will always return the same output.

Note: it doesnt modify any external state or variables.

Eg: function add(a,b){
      return a+b;
    }
      add(2,3) => 5
      add(10,4) => 14
      add(5,3) => 8
      add(2,3) => 5
      add(12,3) => 15
      add(2,3) => 5

Note: React's rendering should be pure - given the same props and state, a component should always render the same out put. This makes components predictable and easier to debug.
      

Impure Functions:
Given the same input will not always return the same output.

let total=0;
Eg: function addTotal(amount){
total += amount
        return total;
     }

      addTotal(2) => 2
      addTotal(3) => 5
      addTotal(2) => 7
      addTotal(3)  => 10

Note: Side effects break this purity , so react provides  useEffect as a way to handle side effects separately from the rendering logic.


6. Lazy initialition:
  If the initial state is the result of an expensive computation, you may provide a function instead, which will be executed only on the initial render.

Definition:
Lazy initialization means you provide a function to useState so that React calls it only once on the initial render to compute the initial state, instead of computing the initial state on every render.

Why & How to Use It

Why: If you have an expensive computation (e.g., reading from localStorage, parsing big data, computing initial configuration), providing the initial state value directly means that computation will run every render. Lazy initialization prevents that overhead. 

How: Pass a function to useState, e.g.

const [data, setData] = useState(() => expensiveInitFunction());


Instead of:

const [data, setData] = useState(expensiveInitFunction());

How do you implement lazy initialization with useState?
Use useState(() => computeInitialValue()) instead of useState(computeInitialValue()).

The first version ensures expensiveInitFunction() runs only on the first render.

*/

//---------------------------------------------------------------

// useState with Primitive Datatypes :
//-------------------------------------

function compute() {
  console.log("inside compute");
  let sum = 0;
  for (let i = 1; i <= 100; i++) {
    sum += i;
  }
  return sum;
}
export function Counter() {
  // const arr = useState(0);
  // console.log(arr); // OP: [0,f]

  let [count, setCount] = useState(compute());

  const increment = () => {
    setCount(count + 1);
    //   setCount(count + 4);
    //   setCount(count + 3);
  };
  // const increment1 = () => {
  //   setCount((prev) => {
  //     return prev + 3;
  //   });
  // };

  return (
    <div>
      <h1>Counter Component</h1>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
      {/* <button onClick={increment1}>Asynchronous Increment</button> */}
    </div>
  );
}

// useState();
// console.log(typeof useState);
root.render(<Counter />);

//-----------------------------------------------------

// useState with Non- Primitive Datatypes :
//-------------------------------------
// export function Counter() {
//   let [user, setUser] = useState({ age: 25, name: "Madhu" });
//   const increment = () => {
//     setUser({ ...user, age: user.age + 1 });
//   };
//   return (
//     <div>
//       <h1>Counter Component</h1>
//       <h2>
//         Name: {user.name} age: {user.age}
//       </h2>
//       <button onClick={increment}>Increment Age</button>
//     </div>
//   );
// }
// root.render(<Counter />);
//--------------------------------------------------------------------
// Without useState
//-------------------

// let count = 0;

// export function Counter() {
//   const increment = () => {
//     console.log(count);
//     count++;
//     // console.log(count);
//     root.render(<Counter />);
//   };

//   return (
//     <div>
//       <h1>Counter Component</h1>
//       <h2>Count: {count}</h2>
//       <button onClick={increment}>Increment</button>
//     </div>
//   );
// }
// root.render(<Counter />);
