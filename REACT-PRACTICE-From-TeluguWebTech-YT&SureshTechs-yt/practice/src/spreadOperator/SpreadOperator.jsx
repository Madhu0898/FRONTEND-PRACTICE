import React, { useState } from "react";

// Spread Operator in React

// The spread operator (...) is a JavaScript feature extensively used in React for its concise syntax and powerful capabilities when working with arrays and objects.

// What is the Spread Operator?
// The spread operator (...) allows you to expand iterable objects (like arrays, objects) into individual elements.

// SpreadOperator with array :
//---------------------------

// const numbers = [1, 2, 3];
// console.log(...numbers); // 1 2 3
//------------------------------------

// const one = ["apple", "mango"];
// const two = ["grapes", "orange"];
// const three = ["pineappe", "banana"];

// const fruits = [...one, ...two, ...three];
// console.log(fruits);

// SpreadOperator with Object :
//----------------------------

// const obj1 = { a: 1, b: 2 };
// const obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }

//----------------------------------------------------------------------

// const obj1 = { a: 1, b: 2 };

// const obj2 = { c: 3, d: 4 };

// const total = { ...obj1, ...obj2 };
// console.log(total);
//-----------------------------------------------------------------------

// Why Use Spread Operator in React?
// 1. Immutability
// React relies on immutability for efficient re-renders and state updates.

// //---------------------------------------------------
// javascript
// // ❌ Don't do this - mutates original state
// state.users.push(newUser);

// // ✅ Do this - creates new array
// setUsers([...users, newUser]);

// //----------------------------------------------
// 2. Cleaner Code
// Reduces boilerplate and makes code more readable.

// 3. Performance
// Helps React's reconciliation algorithm detect changes efficiently.

//------------------------------------------------------------------------------------

// Where We Use Spread Operator in React

// 1. State Updates

const SpreadOperator = () => {
  const [users, setUsers] = useState(["Alice", "Bob"]);

  const addUser = (newUser) => {
    // setUsers([...users, newUser]); // Add to end
    // or
    setUsers([newUser, ...users]); // Add to beginning
  };

  return (
    <div>
      {users.map((user) => (
        <div key={user}>{user}</div>
      ))}
      <button onClick={() => addUser("Charlie")}>Add User</button>
      {/* <Profile /> */}
    </div>
  );
};

export default SpreadOperator;

// function Profile() {
//   const [user, setUser] = useState({
//     name: "John",
//     age: 25,
//     preferences: {},
//   });

//   const updatePreferences = (newPrefs) => {
//     setUser({
//       ...user,
//       preferences: {
//         ...user.preferences, // Keep existing preferences
//         ...newPrefs, // Add/override with new ones
//       },
//     });
//   };

//   return (
//     <div>
//       <h1>{user.name}</h1>
//       <button onClick={() => updatePreferences({ theme: "dark" })}>
//         Set Dark Theme
//       </button>
//     </div>
//   );
// }
