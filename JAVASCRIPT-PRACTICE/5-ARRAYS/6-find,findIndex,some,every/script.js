"use strict";

// What we will see and practice in this part

// find()
// findIndex()
// some()
// every()

// Difference :

//-----------------------------------------------------------------------------------------------------------------
// Method               Return Value                                   Use Case
//-----------------------------------------------------------------------------------------------------------------
// find                 First matching element                         Returns the first matching value
// findIndex            Index of first match                           Locate position of the first match
// some                 true / false                                   Check if any element matches
// every                true / false                                   Check if all elements match
//----------------------------------------------------------------------------------------------------------------------

//--------------------------------------------------------

// find()

// What it does: Returns the first element in the array that satisfies the provided testing function. If no element matches, it returns undefined.

// Use Case: When you need the first matching value from an array.

// const numbers = [10, 20, 30, 40, 50];

// let FirstHighestNumber = numbers.find(function (value) {
//   return value > 25;
// });
// console.log(FirstHighestNumber);  // 30

//--------------------------------------------------------------------------

// findIndex()

// What it does: Returns the index of the first element  that satisfies the  testing function. If no element matches, it returns -1.

// Use Case: When you need the position (index) of the first matching value in an array.

// const numbers = [10, 20, 30, 40, 50];

// let Indexnumber = numbers.findIndex(function (value) {
//   return value > 25;
// });
// console.log(Indexnumber); // 2

//-------------------------------------------------------------------

//some()

// What it does: Tests whether at least on element in the element in the array passes th etesting sunction. It returns true or false.

// Use Case: When you need to check if any element meets the condition.

// const marks = [70, 25, 45, 40, 80];
// const result = marks.some(function (value) {
//   return value > 35;
// });

// console.log(result);

//-------------------------------------------------------------------------------------

// every()

// What it deos: Tests whether all elements in the array pass the testing function. It returns true or false.

// Use Case: When you need to ensure all elements meet the condition.

// let marks = [70, 25, 45, 40, 80];

// let result = marks.every(function (value) {
//   return value > 35;
// });
// console.log(result);
