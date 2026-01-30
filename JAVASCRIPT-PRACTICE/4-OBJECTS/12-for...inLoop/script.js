"use strict";

// Objects part12

// What we will see and practice in this part

// for..in loop. :
//----------------

// What it does? 
// The for...in loop iterates over the property names (keys) of an object. 


// Why Use It
// Handy for listing or processing all enumerable properties of an object.
// Great for debugging or quick traversal—just remember, it's not ideal for arrays. 

// Quick Comparison Table for...in and `Object.keys()` / `Object.values()`

// | Feature                               | `for...in`                                                                                                 | `Object.keys()` / `Object.values()`                                                                         |
// | ------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
// | Iterates over                         | All **enumerable properties**, including inherited through prototype chain ([GeeksforGeeks][1], [Gist][2]) | **Only own enumerable properties** ([GeeksforGeeks][1], [DEV Community][3], [JavaScript.info][4])           |
// | Returns                               | Keys one-by-one                                                                                            | An **array** of keys (`Object.keys`) or values (`Object.values`) ([DEV Community][3], [JavaScript.info][4]) |
// | Use with arrays                       | Not recommended (iterates keys as strings and includes enumerable indices) ([MDN Web Docs][5])             | Works well with array-friendly loops like `for...of`                                                        |
// | Need to exclude inherited properties? | Yes—requires `hasOwnProperty` checks ([Reddit][6], [GeeksforGeeks][1])                                     | No—already filters them out                                                                                 |
// | Simplicity & functional usage         | Straightforward                                                                                            | Produces arrays, enabling `map`, `forEach`, etc. ([DEV Community][3], [JavaScript.info][4])                 |

//---------------------------------------------------------------------------

// Quick Comparison Table Objects and Arrays

//----------------------------------------------------------------------------------------------------------------
// Use Case	     |      for...in Loop Behavior
//---------------------------------------------------------------------------------------------------------------
// Objects	     |      Iterates over property names (keys)
//---------------------------------------------------------------------------------------------------------------
// Arrays	     |     Not recommended—may return keys in arbitrary order, not necessarily indices in sequence 
//----------------------------------------------------------------------------------------------------------------

// For..in loop mainly uses for accessing the keys step by step.
// It returns the objects keys and parent object keys in array.

// let student = {
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, srikakulam",
//  };

//  let student1 = Object.create(student);
//  console.log(student1);  // {}
//  student1.marks = 100;
//  console.log(student1);   // {marks: 100}
//  console.log(Object.keys(student));  //(3) ['name', 'phone', 'address']
// console.log(Object.keys(student1));   // ['marks']
 //  console.log(Object.values(student));  //  (3) ['suresh', 8399980, 'Palasa, srikakulam']
// console.log(Object.entries(student));  // (3) [Array(2), Array(2), Array(2)]


// for (let key in student){
   
//     console.log(key, student[key]);

    
// console.log(student1[key]);
// }

//-------------------------------------------------------------------

const sureshobj = {
    name : "suresh yadam",
    "channel Name" : "suresh techs",
    1 : "hareesh",
    4 : "Swami gamesh",
    3 : "Vishnu",
    50 : "fifty fifty",

};
console.log(sureshobj);

for(let key in sureshobj){
    console.log(key,sureshobj[key]);
}
