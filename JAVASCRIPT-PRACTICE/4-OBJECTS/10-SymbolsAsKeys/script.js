"use strict";

//OBJECTS PART 10 

// What we will see and practice in this part

// Symbols :
//----------

// What is a Symbol?
// A Symbol is a special and unique data type in JavaScript used to create unique identifiers even  if they have same discription.
// Think of a symbol like a secret label that nobody else can accidentally copy or guess.

//--------------------------------

// 📌 Why Use Symbols?

// To create unique keys for object properties.
// To avoid name conflicts in objects.
// Useful in large apps or libraries where many developers are working with the same objects.

// | Feature      | Symbol                        |
// | ------------ | ----------------------------- |
// | Type         | Primitive                     |
// | Uniqueness   | Always unique                 |
// | Used for     | Unique object keys, meta info |
// | Created with | `Symbol(description)`         |

//------------------------------------------------------------

// 🎯 When to Use Symbols
// When adding private-like or hidden properties to objects.

// When creating constants that must be unique.

// When working with special behaviors in JavaScript (like Symbol.iterator, Symbol.toStringTag, etc.).

//---------------------------------------------

//  One-line Summary
// Symbol is a unique and hidden value used as an object key to avoid naming conflicts.

//string

// let name1 = "suresh";
// let name2 = "suresh";
// console.log(name1 === name2); // true

//--------------------------------------

//Symbol:

// let sym1 = Symbol("suresh");
// console.log(sym1);  // OP : Symbol(suresh)
// let sym2 = Symbol("suresh");
// console.log(sym2);  // OP : Symbol(suresh)
// console.log(sym1 === sym2);  // false

//-------------------------------------------------------

// Symbols Prevent accidental overwritting of keys when working with libraries or frameworks.

let name1 = "suresh";
let name2 = "suresh";
console.log(name1 === name2); // true

let sym1 = Symbol("suresh");
let sym2 = Symbol("suresh");

const obj = {
    fullName : name1,
    [sym1] : "value1",
    [sym2] : "value2",

};
console.log(obj);  // OP : {fullName: 'suresh', Symbol(suresh): 'value1', Symbol(suresh): 'value2'}


console.log(Object.keys(obj)); // OP :['fullName']

console.log(Object.getOwnPropertyDescriptor(obj, sym1));

console.log(Object.getOwnPropertySymbols(obj));   // to check how many key are used by symbols // OP :(2) [Symbol(suresh), Symbol(suresh)]

console.log(Reflect.ownKeys(obj));   // to check all keys in object // OP : (3) ['fullName', Symbol(suresh), Symbol(suresh)]

console.log(obj);  // OP : {fullName: 'suresh', Symbol(suresh): 'value1', Symbol(suresh): 'value2'} 
