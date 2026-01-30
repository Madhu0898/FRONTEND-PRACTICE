"use strict";


// What we will see and practice in this part

// Arrays Overview
// length property
// Array.isArray()

//----------------------------------------------------------------

//Array :
//-------

// Arrays are ordered collection of values indexed by numbers.
// key are provided by the JS engine to keep an array in ordered.
// Always the keys are numbers in Array.
// User provides only  values called elements in array.
// In array we provied the values are called Elements.
// Elements(values) can be anything  (string, number, boolean, null, undefined, bigint, symbol, function, array, object etc)

// There are 4 ways to create arrys:

// 1. Array literals[]
// 2. Array constructor(new Array)
// 3. Array.of()
// 4. Sparse arrays

//-----------------------------------------------------------------------------

// 1. Array literals[] :
//-----------------------
// What?
// An array literal is a concise syntax using square brackets ([]) to create an array and optionally initialize it with values:

// Why Use Array Literals (Over Constructors)?
// Cleaner and more readable : The literal syntax is compact, making it the preferred style among developers.

// Quick Summary Table
// Feature	                      Array Literal Syntax	          new Array() Behavior
// Basic creation	              [], [1, 2, 3]	                  new Array(), new Array(1, 2, 3)
// Single numeric element	      [3] → value 3	                  new Array(3) → empty array of length 3
// Readability & Preference	      Strongly preferred	          Less readable; use only when needed
// Behavior of commas	          Holes & trailing allowed	      Length-only variants possible


// let friends = ["hareesh","aravind",1,true];
// console.log(Array.isArray(friends));  Array.isArray(arrayname) is used to see given object is Array or not True/False// OP : true
// console.log(friends); // to see the object values //  ['hareesh', 'aravind', 1, true]
// console.log(typeof friends);  // to see the type  // object
// console.log(friends[0]); // to acccess the elements using keys(index)
// console.log(friends[friends.length -1]); // to access the elements from ending.  true
// console.log(friends.at(-1));  // to access the elements from ending.  true
// console.log(friends.at(8));  // undefined
//---------------------------------------------

// What Is .length?
// The .length property returns (or sets) the number of elements in an array. It’s a built-in property, not a method.

//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// | Feature                | Description                                                                                                                                         |
// | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
// | **Getting the length** | Use `array.length` (no parentheses needed). ([GeeksforGeeks][1], [MDN Web Docs][2])                                                                 |
// | **Time complexity**    | It’s a constant-time operation (O(1)) because JavaScript keeps track internally. ([Reddit][3])                                                      |
// | **Setting the length** | You can manually adjust `length`. Setting it lower truncates the array; setting it higher adds empty slots. ([GeeksforGeeks][1], [MDN Web Docs][2]) |
// | **Underlying value**   | The value is an unsigned 32-bit integer representing the highest index + 1. ([MDN Web Docs][2])                                                     |
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// let friends = ["hareesh","aravind",1,true];
 
// // console.log(friends.length);  // OP : to access the length of an array . It shows how many elements are present in the Array. // OP : 4
// // console.log(friends[friends.length -1]); // to access the elements from ending.  // OP : true
// // console.log(friends.at(-1));  // to access the elements from ending.  // OP : true
// // console.log(friends.at(8));  // Here we are accessed the beyond index number of elements the op is undefined. // undefined

// //updating the element  in array

// // arrayName[indexnumber] = "newElementName";

// friends[0] = "suresh";
// console.log(friends);  // to see the object values  // OP : (4) ['suresh', 'aravind', 1, true].
// friends.name = "myName";  // we cannot add string types for keys its always numbers only to add the new
// console.log(friends);  // OP : (4) ['suresh', 'aravind', 1, true, name: 'myName']

// friends[10] = "hello";
// console.log(friends);  //  OP : (11) ['suresh', 'aravind', 1, true, empty × 6, 'hello', name: 'myName'] length is 11
// In above case Here we have length oof an array is 4 but we gave it index values is 10 then remaining elements are empty in this situation and length of an array is 11, that means we can't provide our own keys if we provide we get these kind of problems

//------------------------------------------------------

const friends = ["suresh","hareesh", "nareesh"];
const friends1 = friends;
console.log(friends1);  // OP : (3) ['suresh', 'hareesh', 'nareesh']
friends1[0] = "john jigiri";
console.log(friends);  // Here we have got same output that means the reference is copied we are updated same // OP : (3) ['john jigiri', 'hareesh', 'nareesh']
console.log(friends1);   // OP : (3) ['john jigiri', 'hareesh', 'nareesh']

// const friends2 = [...friends];
// console.log(friends);  // OP : (3) ['suresh', 'hareesh', 'nareesh']
// console.log(friends2);  // OP : (3) ['suresh', 'hareesh', 'nareesh']

// friends2[0] = "john jigiri";
// console.log(friends);   // Here we have got same output that means the here the value remained same. // OP : (3) ['suresh', 'hareesh', 'nareesh']
// console.log(friends2);   // Here we have got new output that means values is copied using (...sourceobjname) // OP : (3) ['john jigiri', 'hareesh', 'nareesh']
// //----------------------------------------------------------------------------------------------------------------

// const arr1 = [];
// const arr2 = [];
// console.log(arr1 === arr2); // Here reffrence is copied arr1 refference id and arr2 refference id is not same. // OP : false


//-------------------------------------------------------------------------------------------------------

// 2. Array constructor :
//------------------------

// What Is the Array Constructor?
// You can create arrays using the Array constructor, either with or without the new keyword

// const data = new Array(5);
// console.log(data);  // (5) [empty × 5]


// const data1 = new Array(5, 10, "suresh");
// console.log(data1);  // (3) [5, 10, 'suresh']

//-----------------------------------------------------------------------------------

// 3. Array.of() :
//-----------------

// What Is Array.of()?
// The Array.of() method is a static factory function that creates a new Array instance from a variable number of arguments, regardless of their types.

// const data = Array.of(5);
// console.log(data);  //   [5]

// const data1 = Array.of("suresh", 3, 4);
// console.log(data1);  // (3) ['suresh', 3, 4]

//-------------------------------------------------------------------------------------

// 4. sparse array :
//-----------------

// What Is a Sparse Array?
// A sparse array is one where not all indices have been assigned values—resulting in “holes” or gaps:

// Definition: The length of the array may be larger than the count of actual elements it contains.

// const data = ["john","aravind", , , 1];
// console.log(data);   // (5) ['john', 'aravind', empty × 2, 1]

//----------------------------------------------------------------------------------

// DIFFERENCE BETWEEN Object and Array


// Feature                  Object                               Array

// Structure                Unordered                            Ordered
// Key Type                 Strings, Symbols(keys)               Numeric indices
// Access                   By key-obj.key                       By Index -arr[0]
// Use cases                Entities, key-value pairs            Lists, Ordered data 

//----------------------------------------------------------------------------------------------------

// FEW Array examples :


// const numbers = [1,2,3,4,5];
// console.log(numbers);  // (5) [1, 2, 3, 4, 5]

// const fruits = ["apple", "banana", "charry", "data"];
// console.log(fruits);  // (4) ['apple', 'banana', 'charry', 'data']

// const mixed = [8, "suresh", true, null, { key : "value"}];
// console.log(mixed);  // OP : (5) [8, 'suresh', true, null, {…}]


// const products = [
//     {id:1, name : "laptop", price: 50000},
//     {id:2, name : "phone", price: 20000},
//     {id:3, name : "Tablet", price: 5000},
//     {id:4, name: "SmartWatch", price: 1000},
//     {id:5, name: "Headphones", price: 500},
// ];
// console.log(products);

// OP : (5) [{…}, {…}, {…}, {…}, {…}]
// 0: {id: 1, name: 'laptop', price: 50000}
// 1: {id: 2, name: 'phone', price: 20000}
// 2: {id: 3, name: 'Tablet', price: 5000}
// 3: {id: 4, name: 'SmartWatch', price: 1000}
// 4: {id: 5, name: 'Headphones', price: 500}
// length: 5
// [[Prototype]]: Array(0)

//-------------------------------------------------------------------------


