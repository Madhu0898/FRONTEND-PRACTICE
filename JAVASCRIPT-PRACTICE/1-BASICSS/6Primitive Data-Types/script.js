//DATA TYPES :
//------------

//There are two types of Data types are ther they are

// 1. Primitive
// 2. Non-Primitive

// 1. Primitive datatypes :

// There are 7types of Primitive datatypes are there they are

// String
// Number
// Boolean
// BigInt
// undefined
// null
// Symbol

// 2. Non-Primitive datatypes :

// There is only types of Primitive datatypes are there they are

// Objectives

// 1. Primitive Datatypes :
//---------------

// String Data-Type:
//------------------

//  String is a collection of zero and characters, characters are anything.
//Text values enclosed in single, double quotes or template‐literal backticks. Template literals support multi‑line and interpolation (${})
//Strings are immutable: altering creates a new string .

let name1 = "madhu";
console.log(name1);
console.log(typeof name1);
console.log(name1.toUpperCase());

// OP=
// madhu
// string
// MADHU
//---------------------------------------------------------------

let name2 = "";
console.log(name2);
console.log(typeof name2);

// OP=

// string

//--------------------------------------------------

//By using Built-in Objects

let name3 = String("madhu");
console.log(name3);
console.log(typeof name3);

// OP=
// madhu
// string

//-------------------------------------------------------------

// converting String to Object

let name4 = new String("madhu");
console.log(name4);
console.log(typeof name4);

// OP=
// [String: 'madhu']
// object

//-----------------------------------------------
//================================================================================

//Number DataType:-

//JavaScript uses a single numeric type (IEEE 754 double‑precision): handles integers, floats, Infinity, -Infinity, NaN
//Common gotcha: 0.1 + 0.2 !== 0.3 due to floating‑point precision.

// let marks = 80;
// console.log(marks);
// OP=
// 80

//-----------------------------------------------------------

//By using Built-in Objects

// let marks1 = Number(90);
// console.log(marks1);
// console.log(typeof marks, typeof marks1);
// OP=
// 90
// number number

//-------------------------------------------------------------------

// converting Number to Object

// let marks2 = new Number("80");
// console.log(marks2);
// console.log(typeof marks2);  //to see the type of a

// OP=
// [Number: 80]
// object

//--------------------------------------------------------------------
//======================================================================================

// NAN Data-Type
// //---------------

// let result = "suresh" / 10;
// console.log(result);
// console.log("suresh" / 10);
// console.log(typeof "suresh" / 10);
// console.log(typeof ("suresh" / 10));
// let result1 = result + 1;
// console.log(result1 ** 0);
// console.log(typeof NaN);
//==================================================================

//Bigint Data-Type :
//------------------

//Handles integers beyond Number.MAX_SAFE_INTEGER (≈ 9e15). Use 12345678901234567890n or BigInt("…").
//Cannot mix with regular numbers in operations — it throws TypeError.

//Type conversion (Bigint into Number)
//--------------------------------------

// let biginttonumber = Number(noOfLikes);
// console.log(biginttonumber);

// let num1 = "50";
// console.log(num1);

//Type conversion (array into Number)
//-----------------------------------

// console.log(Number(num1));
// console.log(+num1);
//============================================================

// Boolean Data-Type
//-------------------
//Only two values: true or false.
//Practically used in conditions and comparisons. Expressions like x > y produce a Boolean result.

// let isBookGood = true;
// console.log(isBookGood);
// console.log(typeof isBookGood);

// let isBookGood1 = false;
// console.log(isBookGood1);

// let isBookGood2 = Boolean();
// console.log(isBookGood2);
// console.log(typeof isBookGood2);

// if (isBookGood) {
//   console.log("Yes Buy It.");
// } else {
//   console.log("Don't Buy It.");
// }

// if (isBookGood2) {
//   console.log("Yes Buy It.");
// } else {
//   console.log("Don't Buy It.");
// }
//=========================================================================
