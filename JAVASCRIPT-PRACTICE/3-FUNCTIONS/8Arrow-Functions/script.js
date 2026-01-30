"use strict";

// What we will see and practice in this part

// Arrow Function :
//-----------------

// What is an Arrow Function?
// An arrow function is a shorter way to write functions in JavaScript. It uses => (which looks like an arrow) instead of the function keyword.

// Why Use Arrow Functions?
// Shorter syntax - Less typing than regular functions

// No binding of this - this keeps its meaning from the surrounding code

// Good for simple functions - Especially for one-liners

// How to Use Arrow Functions
// Example 1: Basic Function

// Regular function
// function add(a, b) {
//   return a + b;
// }

// // Arrow function
// const add = (a, b) => {
//   return a + b;
// };

// Even shorter (for single expression)
const add = (a, b) => a + b;

console.log(add(2, 3)); // Output: 5

//-------------------------------------------------------

// Example 2: Single Parameter

// Regular function
// function square(x) {
//   return x * x;
// }

// Arrow function
const square = (x) => x * x;

console.log(square(4)); // Output: 16

//------------------------------------------------------------------------------

// Example 3: Array Methods

const numbers = [1, 2, 3, 4];

// Regular function with map
// const doubled = numbers.map(function (num) {
//   return num * 2;
// });

// Arrow function with map
const doubled = numbers.map((num) => num * 2);

console.log(doubled); // Output: [2, 4, 6, 8]

// Key Points:
// If there's only one parameter, you can omit parentheses

// If the function body is a single expression, you can omit return and curly braces

// Arrow functions are great for callbacks and array methods

// They don't have their own this context (unlike regular functions)
