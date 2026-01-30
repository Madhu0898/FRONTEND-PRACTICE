"use strict";

// What we will see and practice in this part

// Function Callbacks:

//A callback function in JavaScript is a functiion passed as an argument to another function, which is then executed later by that function, either synchronously or asynchronously.

// When function is passed as an argument, it is just a refference to that function, not executed immediately, The function receiving it decides when and how to call it.

// NOTE :
// While powerful, overusing callbacks can lead to messy code (callback hell).
// For better alternates, Consider Promises or Async/Await.

// const sureshAnnaPelli = {
//     date : `13-04-2025`,
//     address : {
//         city : "Palasa",
//         District : "Srikakulam",
//     },
//     waitingForGiftPackingStatus : function(flowers,fn){
// console.log(`Preparing boquee using ${flowers}`);
// // return "completed";
// fn("completed ra");
//     },

// };
// const result = sureshAnnaPelli.waitingForGiftPackingStatus("red roses", function(msg){
//     console.log(msg);
//  console.log(`will come to your home, we both will go`);
// });
// console.log(result);
// console.log("bath");
// console.log("dressing");

//-------------------------------------------------------------------------

//  Guess the Out Put:

function greet (name, callback) {
    console.log("Hello, " + name);
    callback();
}

function sayGoodbye(){
    console.log("Goodbye!");
}
greet("suresh", sayGoodbye);

// OP : Hello, suresh
// OP : Goodbye!
