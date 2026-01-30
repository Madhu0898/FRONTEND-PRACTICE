"use strict";

//OBJECTS PART 11

// What we will see and practice in this part

// hasOwnProperty:
//----------------

// What is hasOwnProperty()?
// hasOwnProperty() is a method in JavaScript used to check if an object has a specific property defined directly on it (not inherited from a prototype).

//Syntax:
// object.hasOwnProperty('propertyName');

// true → if the property exists on the object itself.

// false → if the property is not present or inherited.

//  One-Line Summary:
// hasOwnProperty() checks if a property belongs directly to the object, not to its prototype.


let student = {
    name : "suresh",
    age : 30,
    address : "Palasa, Srikakulam",
    marks : "87",
}
console.log(student);
console.log(student.hasOwnProperty("name"));  // OP : true
console.log(student.hasOwnProperty("marks"));   // OP : true

const student1 = Object.create(student);
console.log(student1);  
// OP : 
// {}
// [[Prototype]]: Object

console.log(student1.hasOwnProperty("marks"));  // OP : false

console.log("marks" in student1);  // OP : true
