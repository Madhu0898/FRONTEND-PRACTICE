"use strict";

// What we will see and practice in this part

// Object destructuring

// Array destructuring

//-----------------------------------------------------------------------------

// Object destructuring:
//----------------------

// Uses curly braces {}

// Matches property names exactly (unless aliased)

// Order doesn't matter

// Can use default values

// When to Use?
// Use object destructuring when working with objects and you care about property names

// Can rename variables during destructuring

// let person = { name: "john", age: 18, city: "Palasa" };

// const { name, age, city: mycity } = person;

// console.log(name);  // john
// console.log(age);  // 18
// console.log(mycity);  // Palasa

//-----------------------------------------------------------------

// Can rename variables during destructuring

// let person = { name: "john", age: 18, city: "Palasa" };

// const { city: mycity, ...rest } = person;

// console.log(mycity); // Palasa
// console.log(rest); // {name: 'john', age: 18}
//----------------------------------------------------------------------

// Array destructuring :
//----------------------

// Uses square brackets []

// Order matters (based on array indices)

// Can skip elements

// Can use rest pattern

// Can use default values

// When to Use?
// Use array destructuring when working with arrays/iterables and you care about position/order

//----------------------------

// const numbers = [1, 2, 3];

// console.log(numbers[0]);  // 1

// const [first, second, third] = numbers;

// console.log(second, first, third);  // 2 1 3

//-----------------------------------------------------------------

// Can skip elements

// const numbers = [1, 2, 3];

// console.log(numbers[0]); // 1

// const [first, , third] = numbers;

// console.log(first, third); // 1 3

//------------------------------------------------------------------------------------

// Can use rest pattern

// const numbers = [1, 2, 3];

// console.log(numbers[0]); // 1

// const [first, ...restOfNumbers] = numbers;

// console.log(first); // 1
// console.log(restOfNumbers); // (2) [2, 3]
