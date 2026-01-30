"use strict";

// What we will see and practice in this part.

// [[prototype]]
// --proto__?
// prototypal inheritance

//  Prototypal inheritance :
//--------------------------

// 💡 What is a Prototype?

//protype is the internal link to an object's prototype.
// protype is a way to access or set the prototype(parent-Object.)
// A term who says the Objects parentname.

// In JavaScript, a prototype is like a blueprint that allows objects to share properties and methods.

// Think of it like a default set of tools that objects can use.

// Why use it?	
// To reuse code (methods/properties) efficiently.

// How to use it?	
// Add methods to ConstructorFunction.prototype.

// Prototype Chain:
//----------------

//How it works:

// If JavaScript doesn't find a method on the object, it looks in its prototype, then its prototype's prototype, and so on — this is called the prototype chain.
// When a property or method is accessed on an object
// JavaScript checks the object itself
// If not found, it looks at the [[Prototype]] chain until it finds the property or reaches null.

// let student = {
//     name : "suresh",
//     age : 30,
//     address : "Palasa, Srikakulam",

// };

// console.log(student);

//-------------------------------------------------
//protypal inheritance : Objects can inherit properties and methods from another object through their ([[prototype]]/ parent) chain.
//---------------------

// to set prototype for object : 
// Syntax:
//   Object.setPrototypeOf(newObject,oldObject); 
// or
//  newObject.__proto__ = oldObject;

// to know the prototype of a object :
//Syntax:
// console.log(Object.getPrototypeOf(newObject)); 
// or
// console.log(newObject.__proto__);

//-------------------------------------------------------------

// /protypal inheritance : Objects can inherit properties and methods from another object through their ([[prototype]]/ parent) chain.
//---------------------

// let animal = {
// eats :true,
// walks () {
//     console.log("Animal Walks.");
// },
// };

// let dog ={
//     barks : true,
// };
// console.log(dog);  
// Object.setPrototypeOf(dog,animal);  // to set prototype for object // OP : {barks: true}barks: true[[Prototype]]: Objecteats: truewalks: true[[Prototype]]: Object
// // dog.__proto__ = animal; // to set prototype for object // OP : {barks: true}barks: true[[Prototype]]: Objecteats: truewalks: true[[Prototype]]: Object
// console.log(dog.eats);  // OP : true
// console.log(Object.getPrototypeOf(dog));  // to know the prototype of a object // OP : {eats: true, walks: true}
// console.log(dog.__proto__);  // to know the prototype of a object // OP : {eats: true, walks: true}

//------------------------------------------------------

//Creating empty object and assigning ptototype of oldobject.

// Syntax :
//variable newobjectname = Object.create(old object);

// let animal = {
// eats :true,
// walks () {
//     console.log("Animal Walks.");
// },
// };

// const animalDetails = Object.create(animal);

// console.log(animalDetails);

//---------------------------------------------------------------

// const grandparent = {surname : "smith"};
// const parent = Object.create(grandparent);
// parent.fname = "john";

// const child = Object.create(parent);
// child.age = 30;
// console.log(child.age); // OP : 30
// console.log(child.fname);  // OP : john
// console.log(child.surname);  // OP : smith
// console.log((Object.getPrototypeOf(grandparent)));  // OP : {__defineGetter__: ƒ, __defineSetter__: ƒ, hasOwnProperty: ƒ, __lookupGetter__: ƒ, __lookupSetter__: ƒ, …}
// console.log((Object.getPrototypeOf(Object)));   // OP : ƒ () { [native code] }

//----------------------------------------------------------------------------

// Creating a newempty object and keeping null as prototype.

// const emptyobj =Object.create(null);
// console.log(emptyobj);  // OP : {} No properties


//------------------------------------------------------------------

// let fname = "suresh";  
// console.log(fname);   // OP : suresh
// console.log(fname.toUpperCase()); // OP : SURESH

// let fname1 = new String("suresh");
// console.log(fname1);  // OP : String {'suresh'}
// console.log(fname1.toUpperCase());  // OP : SURESH


