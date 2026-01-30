"use strict";

// What we will see and practice in this part

// push()
// pop()
// shift()
// unshift()

//---------------------------------------------------------------------------------------------
// Method       Adds/Removes         From Where                      Returns
//---------------------------------------------------------------------------------------------
// push          Adds                 End of an array               New length of an array
// pop           Removes             End of an array                Removed element
// shift         Removes              start of an array             Removed element
//unshift        Adds                 start of an array             New length of an array
//---------------------------------------------------------------------------------------------

//-------------------------------------------------------------------------------------------------------

// push :
//-------

// What is push()?

// push() modifies the original array.
// push() is a built-in array method, that Adds one or more elements to the end of an array.
// It returns the new length of that array.


// Why Use push()?

// Easy appending: You don’t need to know the last index of the array—push() handles that for you.
// Multiple elements: You can append more than one element at once.
// Value returned: It gives you the updated length of the array, which can be helpful in logic.


// How to Use push() – Simple Steps

// Start with an existing array.
// Call .push(item1, item2, ...) on that array.
// The array grows and the method returns a number: the new length.


// const fruits = ["apple", "banana"];
// console.log(fruits); // (2) ['apple', 'banana']
// fruits.push("orange")  // It adds the element from end of an array.
// console.log(fruits);  // (3) ['apple', 'banana', 'orange']
// console.log(fruits.push("mango","grapes")); // It adds the element in the end of an array, it returns the lenth of an array. // 5
// console.log(fruits);    // (5) ['apple', 'banana', 'orange', 'mango', 'grapes']


// Example 3: Using with Empty Array

// let empty = [];
// console.log(empty.pop(1)); // undefined
// console.log(empty);            // []


//------------------------------------------------------------------------------

//pop() :
//-------

// What Is pop()?

// pop() is a built-in array method in JavaScript. It removes the last element from an array, modifies the original array, and returns the removed element.
//It returns the removed element

// Why Do We Use pop()?

// Simple removal of the last item: No need to track the array length manually; pop() does it for you.
// Stack / LIFO operations: Perfect for use in Last-In-First-Out data structures like undo features or navigation history.
// Immediate feedback: Since it returns the removed value, you can use it right away in further logic.


// How to Use pop() – Steps

// Start with an array that has one or more elements.
// Call .pop() on that array.
// The method removes the last element, returns it, and shrinks the array's length by one.


// const fruits = ["apple", "banana", "mango", "grapes"];
// console.log(fruits);  //(4) ['apple', 'banana', 'mango', 'grapes']
// fruits.pop()               // It removes the element from end of an array.
// console.log(fruits);  // (3) ['apple', 'banana', 'mango']

// const removedElement = fruits.pop();   // It removes the element from end of an array by adding the new variable.
// console.log(removedElement);   // It removes the element from end of an array, and returns the removed element. //mango
// console.log(fruits);  // (2) ['apple', 'banana']

//------------------------------------------------------------------

// Using pop() on an Empty Array

// let empty = [];
// let result = empty.pop();
// console.log(result); // undefined
// console.log(empty);  // []

//------------------------------------------------------------------------------

// shift():
//---------

// What Is shift()?

// The shift() method is a built-in JavaScript array method that removes the first element from an array, alters the original array.
// It returns the removed element.


// Why Do We Use shift()?

// Removing the first item: Makes it easy to drop the element at index 0 without manual handling of indexes.
// FIFO operations (queues): shift() is perfect when you need to process elements in the order they were added—First In, First Out. 
// Easy access to removed value: Since it returns the removed element, you can use it immediately in your code.

// How to Use shift() – Simple Steps
// Begin with an existing array.
// Call array.shift()—no arguments needed.
// Behind the scenes, all elements shift left by one position, the array's length decreases, and the removed value is returned. 
// If the array is empty, calling shift() returns undefined. 


// Example 1: Removing the First Element

// const fruits = ["apple", "banana", "mango", "grapes"];
// console.log(fruits.shift());   // It removes the first element in an array, and returns the removed element.
// console.log(fruits); // (3) ['banana', 'mango', 'grapes']

// Example 3: Behavior with Empty Arrays

// let empty = [];
// let removed = empty.shift();
// console.log(removed); // undefined
// console.log(empty);   // []

// Attempting to shift() from an empty array just returns undefined. 

//-----------------------------------------------------------------------------------------------

// unshift() :
//-------------

// What Is unshift()?

// unshift() is a built-in array method in JavaScript that adds one or more elements to the beginning of an array. It modifies the original array.
// It returns the new length of that array.


// Why Use unshift()?

// Prepend elements easily: No need to manually shift elements—you can simply add new ones at the start.
// Useful for queue-like behavior: Perfect for scenarios where items need to be added to the front, like priority queuing.
// Provides feedback: It returns the updated length of the array, which can be handy for managing array size logic.


// How to Use unshift() – Simple Explanation

// Begin with an existing array (empty or with values).
// Call array.unshift(element1, element2, ...).
// The method inserts those elements at the start, shifts existing ones to higher indexes, updates the array length, and returns that new length.


// Example 1: Adding to the Front

// const fruits = ["apple", "banana", "mango", "grapes"];
// console.log(fruits.unshift("casicumm"));  // It adds the element in the begining of an array, it returns the lenth of an array. // 5


// Example 2: Adding Multiple Elements and dulipcates

// let nums = [23, 76, 19, 94];
// console.log(nums.unshift(28, 65,19,));  // new length: 7
// console.log(nums);  // [28, 65, 19, 23, 76, 19, 94]


// Example 3: Using with Empty Array

// let empty = [];
// console.log(empty.unshift(1)); // 1
// console.log(empty);            // [1]




//---------------------------------------------------------------------


// Guess the  Output

let numbers = [1,2,3,];

numbers.push(4);
console.log(numbers);
numbers.unshift(0);

let last = numbers.pop();
let first = numbers.shift();

console.log(numbers); // (3) [1, 2, 3]
console.log(last);    // 4
console.log(first);   // 0

//--------------------------------------------------------------------------------------------
