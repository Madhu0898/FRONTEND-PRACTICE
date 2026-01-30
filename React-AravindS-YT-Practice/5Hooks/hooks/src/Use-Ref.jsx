import React, { useState, useEffect, useRef } from "react";

/*

1. useRef:
    - The useRef hook is used to create a mutable reference that persists across re-renders.

=> What is useRef

   useRef is a built-in React Hook that returns a mutable object whose .current property you can set. 
   The value stored in the ref object persists across component renders (it doesn’t reset each time). 
   Unlike state, updating a ref does not trigger a component re-render.
 
2. Why we use useRef in React

 To reference a DOM element directly (for example: to focus an input, get its value, integrate with a non-React library). 

 To store mutable values across renders without causing re-renders — useful for things like timer IDs, previous values, or any value you want to keep without affecting UI. 

 It helps optimize performance or avoid unnecessary state updates when a value changes that doesn’t need UI update.


3. Signature of useRef & it's Functionality:

 useRef(currentValue)=>{current: currentValue}
    - It returns a ref object with a .current property initialized to the passed argument (currentValue).
    - The ref object can be used to store a mutable value that persists across re-renders without causing re-renders when updated.

4. Real time usecases of useRef:

We create h1 using useRef(null).

Assign it to <h1 ref={inputRef}> </h1> so h1.current becomes the DOM node.

In useEffect (on mount) we call inputRef.current.focus().

This is a direct DOM interaction using useRef.


What is forwardRef:

The function React.forwardRef is a React utility that lets a functional component accept a ref from its parent and forward it to a child DOM node or component. 

Without forwardRef, if you attach a ref prop to a functional component, that ref will refer to the component instance wrapper (or be undefined) — not the child DOM or inner component you intended.


What is a Higher-Order Component (HOC):

A Higher‑Order Component is a pattern in React: a function that takes a component and returns a new component (enhanced or wrapped). 

HOCs are used to share logic (e.g., logging, authentication, theming) across many components without repeating code.

Problem when using refs: If you wrap a component in a HOC, and you attach a ref to the wrapped component, by default the ref will point to the wrapper component (the HOC) instead of the inner (wrapped) component or DOM node.


What is useImperativeHandle:

It’s a React Hook you use in a child component (usually along with forwardRef) to customize what its ref exposes to the parent. 

Instead of the parent getting the full DOM node or internal details, you define exactly what methods or properties the parent should be able to call.

Why you use useImperativeHandle:

To encapsulate implementation details of a component while still giving parent components some imperative control (for example: a focus method, a scrollIntoView, etc). 

When you need the parent to call methods on a child component directly, instead of via props/state—especially for things like modals, inputs, or library-style components. 

It helps you avoid exposing more than necessary (the “API” of the child) and keeps the component clean and easier to maintain.

*/

const list = [];

const UseRef = () => {
  const [count, setCount] = useState(0);

  // Without useRef, each render creates a new object in memory:

  //const user = { name: "Madhu", age: 25 };
  //1st render user = 400 memory address
  //1st render user = 500 memory address

  //   list.push(user);
  //   if (list.length === 2) {
  //     console.log(list);
  //     console.log(list[0] === list[1]);  //false
  //   }

  //----------------------------------------------------

  // With useRef, the same object reference is maintained across renders:

  const reference = useRef({ name: "Madhu", age: 25 });

  //   {current: { name: "Madhu", age: 25 }}; // reference object

  //   console.log(reference);

  //   list.push(reference);
  //   if (list.length === 2) {
  //     console.log(list);
  //     console.log(list[0] === list[1]); //true
  //   }

  const updateName = () => {
    reference.current.name = "Muddala Madhu"; // Updating the name property of the ref object
  };

  //----------------------------------------------------

  const element = useRef(null);
  useEffect(() => {
    console.log(element);
    element.current.innerText = "Hello from useRef!";
  }, []);

  return (
    <div>
      {/* <h1>UseRef hook</h1> */}
      {/* <p>count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={updateName}>Update Name</button> */}
      <h1 ref={element}>UseRef</h1>
    </div>
  );
};

export default UseRef;
