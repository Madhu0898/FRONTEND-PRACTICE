"use strict";

// What we will see and practice in this part

// parameters
// arguments

// Difference between parameter and rest Arguments.

// 💡 Quick Difference:

// Parameter = Placeholder in the function definition.

// Argument = Actual value passed during the function call.
//----------------------------------------------------------------------------------------------
// Aspect                Parameters                               Arguments
//----------------------------------------------------------------------------------------------
// Defination            Variables declared in the function       Values passed to the function
//-----------------------------------------------------------------------------------------------
// When defined          At the time of function decleration      At the time of function call
//------------------------------------------------------------------------------------------------
// Scope                 Exists inside the function               exists only during the call
//------------------------------------------------------------------------------------------------ 

// rest parameter
// Difference between spread operator and rest parameter.
// Functions Practice

//=========================================================================================================================


//-------------------------------------------------------------------------------------------------------------------------------------
//  Feature                    Rest Parameter                                  Spread Parameter
//-------------------------------------------------------------------------------------------------------------------------------------
// Purpose                    Collects multiple values into an array.          Expands elements of an array or object.
// Location of Use            In function parameter lists.                     In function call, array literals, or Object literals.
// Data Type                  Always results in an array.                      Can work with arrays, Objects or iterables.
// Position in Syntax         Must be in the last parameter.                   Can be used anywhere ab expansion is needed.
//---------------------------------------------------------------------------------------------------------------------------------------

//----------------------------------------------------------------------------------------------------------------------------------------------------

// Parameters :
//-------------
// What is a Parameter?
// A parameter is like a placeholder or a variable that you put inside a function’s parentheses.
// It is used to receive a value when the function is called.

// Why we use Parameters?
// We use parameters to make functions flexible and reusable so they can work with different inputs without rewriting the code.

// How we use Parameters?
// Define them in the function declaration (inside parentheses).

// Pass the actual values (called arguments) when calling the function.

// The function uses those values in its code.



// eg : 

// function greet(name) {
//    console.log(`Hello, ${name}`);
// };

// greet ("naresh");

//------------------------------------------------
// eg :

// function add(a, b) {
//   console.log(a + b);
// }

// add(5, 3);   // Output: 8
// add(10, 20); // Output: 30

//-------------------------------------------------------------------------------------

// function greet(name = "Guest") {
//   console.log("Hello " + name);
// }

// greet();        // Output: Hello Guest
// greet("Madhu"); // Output: Hello Madhu

//-------------------------------------------------------------------------------------------

//========================================================================================================


//Arguments :
//------------

// What is an Argument?
// An argument is the actual value you give to a function when you call it.
// It’s the real data that gets passed into the function’s parameters.

// Why we use Arguments?
// We use arguments to tell the function what data to work with.
// Without arguments, a function can’t process specific input.

// How we use Arguments?
// Write the function with parameters (placeholders).

// Call the function and give it arguments (real values).

// The function uses those values in its logic.


// Examples
// Example 1 — Single argument


// function greet(name) {
//   console.log("Hello " + name + "!");
// }

// greet("Madhu"); // "Madhu" is the argument → Output: Hello Madhu!
// greet("John");  // "John" is the argument → Output: Hello John!


// Example 2 — Multiple arguments

// function add(a, b) {
//   console.log(a + b);
// }

// add(5, 3);   // 5 and 3 are arguments → Output: 8
// add(10, 20); // 10 and 20 are arguments → Output: 30



// Example 3 — arguments object (special case)
// In JavaScript, inside a function, you can access all passed arguments (even without defining parameters) using the arguments object.

// function showArguments() {
//   console.log(arguments);
// }

// showArguments(1, "Hello", true); 
// Output: [1, "Hello", true] (like an array)
//============================================================================================


// Rest parameter :
//------------------


// What is a Rest Parameter?
// A rest parameter is a special way to collect all remaining arguments into a single array when calling a function.
// It uses three dots (...) before the parameter name.

// Why we use Rest Parameter?
// We use it when we don’t know how many arguments will be passed to the function.
// It helps make functions flexible for any number of inputs.

// How we use Rest Parameter?
// Write ... before the last parameter name in the function definition.

// All extra arguments will be stored in that parameter as an array.

// You can loop or use array methods on it.

// Examples
// Example 1 — Collect all arguments

// function showNumbers(...numbers) {
//   console.log(numbers);
// }

// showNumbers(1, 2, 3);      // Output: [1, 2, 3]
// showNumbers(5, 10, 15, 20) // Output: [5, 10, 15, 20]
// Here, numbers is an array containing all arguments.


// Example 2 — Sum of all numbers

// function sum(...nums) {
//   let total = 0;
//   for (let n of nums) {
//     total += n;
//   }
//   console.log(total);
// }

// sum(1, 2, 3);       // Output: 6
// sum(10, 20, 30, 40) // Output: 100


// Example 3 — Mixing normal & rest parameters

// function greet(message, ...names) {
//   for (let name of names) {
//     console.log(message + " " + name);
//   }
// }

// greet("Hello", "Madhu", "John", "Sara");
// // Output:
// // Hello Madhu
// // Hello John
// // Hello Sara

// Here,
// message gets the first argument.
// ...names collects the rest into an array.

// 💡 Key points:

// Rest parameter must be last in the parameter list.

// Stores remaining arguments in an array.
//=========================================================================================================


// Functions Practice
// Task 1.

// function greet(name) {
//    console.log(`Hello, ${name}`);
// };

// greet ("naresh");

//------------------------------------------------------------------------------------------------

// Task 2.

// function add(a, b) {
//     return a + b;
// };
// let result = add(10, 20);

// console.log(result);

//------------------------------------------

// Task 2 same task but in different way

// function add(a, b){
//     return a + b;
// };
// console.log(add(10,20));

//-----------------------------------------------------------------------