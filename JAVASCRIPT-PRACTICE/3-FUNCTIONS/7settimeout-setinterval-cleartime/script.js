"use strict";

// What we will see and practice in this part

// setTimeout
// setInterval

// setTimeout() :
//---------------

// Deffination : Executes a function once after a specified delay (in milliseconds).

// What is setTimeout?
// setTimeout is a JavaScript function that delays the execution of code by a specified number of milliseconds.

// Why Use setTimeout?
// To run code after a delay (e.g., showing a notification after 3 seconds).

// To schedule tasks (e.g., auto-save after user stops typing).

// To simulate async operations (like API calls in demos).

// How to Use setTimeout?

// setTimeout(() => {
//    // Code to run after delay
// }, delayInMilliseconds);

// Key Notes:
// ✔ Always provide an initialValue (e.g., 0 for sums, {} for objects).
// ✔ accumulator stores the intermediate result between iterations.
// ✔ Alternative to loops for complex accumulations.
//------------------------------------------------

// setInterval() :
//-----------------

// What is setInterval?
// setInterval is a JavaScript function that repeats code execution at fixed time intervals (in milliseconds) until stopped.

// Why Use setInterval?
// To run code repeatedly (e.g., live clock, auto-refresh data).

// For animations or periodic updates (e.g., slideshow, progress bar).

// To poll APIs (check for updates every few seconds).

// How to Use setInterval?

// const intervalId = setInterval(() => {
//    // Code to repeat
// }, delayInMilliseconds);

// // Stop later with:
// clearInterval(intervalId);

// Key Notes:
// ✔ Always clear intervals (clearInterval) when done to avoid memory leaks.
// ✔ Delay accuracy isn’t guaranteed (browser throttles background tabs).
// ✔ Alternative for animations: requestAnimationFrame (smoother).

//------------------------------------------------------------------------------------------------

//-------------------------------------------------------------------------------------------------------------
// Feature                  setTimeout                                    setInterval
//---------------------------------------------------------------------------------------------------------------------------------
// Execution               Executes once after the delay.                 Executes repeatedly after the delay.
// Use Case                Delay execution of code                        Repeated execution of code.
// Stoppin Execution       Not needed unless manually cancelled.          Use clearInterval() to stop.
//------------------------------------------------------------------------------------------------------------------------

const cancelbtn = document.getElementById("cancelbtn");

console.log("start");
console.log("end");

const timeout = setTimeout(function () {
  console.log("5 seconds completed");
  clearInterval(interval);
}, 5000);

let counter = 1;
const interval = setInterval(function () {
  console.log("1 second completed", counter);
  counter++;
}, 1000);

cancelbtn.addEventListener("click", function () {
  clearTimeout(timeout);
});
