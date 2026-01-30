"use strict";

// What we will see and practice in this part

// Arrays forEach
// Arrays map
// Arrays reduce

//--------------------------

// Differences:

// Features                 |   forEach                      |  map                           | reduce
//------------------------------------------------------------------------------------------------------------------------------------
// Purpose                  |  Executes for each element     | Transforms array elements      | Reduces array to a single value
// Returns                  |  Undefined                     | New array                      | single value
// Changes original array?  |  No                            | No                             | NO
//----------------------------------------------------------------------------------------------------------------------------------------

//-----------------------------------------------------------------------------------------------------------------------------------------------------

// forEach() :
//------------------
//Purpose : Executes a provided function once for each array element.

// Returns : Nothing. It just performs the operation on each element (used for side effects).

// Best Use Case: When you  want to iterate over an array and perform actions like loh=gging, updating variables, etc.
//----------------------------------------------------------------------------
// (method) Array<string>.forEach(callbackfn: (value: string, index: number, array: string[]) => void, thisArg?: any): void
// Performs the specified action for each element in an array.

// @param callbackfn — A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array.

// Why use it?

// Simplifies iteration over arrays.
// Cleaner and more readable than traditional for loops.

// How to use it?

// array.forEach((element, index) => {
//   // Do something with each element
// });

// Note: forEach doesn't return anything (undefined), unlike map() or filter().

// let gifts = ["Watch","Samrtphone","Smartwatch","Bat","Ball","Shoes","IndianJersey","CricketKit","WaterBottle","Cap",];

// // console.log(gifts[9]);
// let result = gifts.forEach(function( value, indexNum, array){
//     console.log( value, indexNum, array);
//     //array[1] = "testing";
// });

// console.log(result);  // OP : undefined

//--------------------------------------------

// let studentMarks = [89,79,45,76,87,45];
// let totalSum = 0;
// studentMarks.forEach(function(value){
//  totalSum = totalSum + value;
// });
// console.log(totalSum);     // OP : 421

//-------------------------------------------------------------------------------------------------------------------------------------------------

// map() :
//------

// What is Array.map?

// The Array.map() method creates a new array by applying a function to each element in the original array, without changing the original array.

// Purpose: Creates a new array by applying a transformation function to each element of the original array.

// Returns: A new array containing the transformed elements.

// Best Use case: When you want to modify each element of an array and get a new array.

// let gifts = ["Watch","Samrtphone","Smartwatch","Bat","Ball","Shoes","IndianJersey","CricketKit","WaterBottle","Cap",];

// const result = gifts.map(function(value){
// return value.toUpperCase();                // OP : (10) ['WATCH', 'SAMRTPHONE', 'SMARTWATCH', 'BAT', 'BALL', 'SHOES', 'INDIANJERSEY', 'CRICKETKIT', 'WATERBOTTLE', 'CAP']
// // return 10;                              //  OP : (10) [10, 10, 10, 10, 10, 10, 10, 10, 10, 10]

// });
// console.log(result);
// console.log(gifts);

//-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//reduce() :
//-----------

// What is Array.reduce?
// The Array.reduce() method processes an array and condenses it into a single value (like a sum, average, or merged object) by applying a function repeatedly on each element.

// Purpose: Reduces the array to a single vlaue by applying a function cummulatively to each element, using an accumulator.

// Returns: A single value.

// Best Use Case : When you want to calculate a single result like a sum, product, or even an object.

// Why Use Array.reduce?
// Aggregates data (sum, product, max/min).

// Transforms arrays into objects/strings.

// Flexible (can return any single value: number, string, object, etc.).

// How to Use Array.reduce?

// const result = array.reduce((accumulator(previous value), currentItem, index) => {
//   return updatedAccumulator; // Value passed to next iteration
// }, initialValue);

//--------------------------------------------

// const studentMarks = [89,79,45,76,87,45]

// const totalMarks = studentMarks.reduce(function(preValue, currentValue, i, arr){
//     console.log(preValue, currentValue, i);
//     return preValue + currentValue;
// });
// console.log(totalMarks);

//---------------------------------------------------------------------------------------------------------

// const studentMarks = [89,79,45,76,87,45]

// const totalMarks = studentMarks.reduce(function(preValue, currentValue, i, arr){
//     console.log(preValue, currentValue, i);
//     return preValue + currentValue;
// },0);
// console.log(totalMarks);  // OP : 421

//-----------------------------------------------------------------------------------------------

// Keeping Initial value as an emptyArray[]

// let gifts = ["Watch","Samrtphone","Smartwatch","Bat","Ball","Shoes","IndianJersey","CricketKit","WaterBottle","Cap",];

// const finalGifts = gifts.reduce(function(updatedArr,cur, i, arr){
//     console.log(updatedArr,cur);
//     updatedArr.push(cur);
//     return updatedArr;
// },[]);

// console.log(finalGifts);
//---------------------------------------------------------------------------------

// Keeping Initial value as an emptyObject{}

// let gifts = ["Watch","Samrtphone","Smartwatch","Bat","Ball","Shoes","IndianJersey","CricketKit","WaterBottle","Cap",];

// const finalGiftsObjects = gifts.reduce(function(updatedObj,cur, i, arr){
//     console.log(updatedObj,cur);
//     updatedObj[i] = cur;
//     return updatedObj;
// },{});

// console.log(finalGiftsObjects);
