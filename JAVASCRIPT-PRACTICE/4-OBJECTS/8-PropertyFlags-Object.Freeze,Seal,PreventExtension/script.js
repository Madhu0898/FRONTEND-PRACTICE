"use strict";

// OBJECTS PART8

// What we will see in this part

// Property flags
// Object.freeze()
// Object.seal()
// Object.preventExtension()

//------------------------------------------------------

// nonstrict mode:
//----------------
//eg
// x = 10;
// console.log(x);  // OP : Uncaught ReferenceError: x is not defined

//-------------------------------------------------

// Strict mode:
//-------------

// let x = 10;
// console.log(x);  // OP : 10

//--------------------------------------------------------

// Property flags :
//-------------------

//Define metadata for onject properties like variable, enumerable,configurable.

// What are property flags?
// Property flags are internal settings (attributes) that define how a JavaScript object property behaves—specifying whether it can be changed, enumerated, or deleted.

// Why use property flags?
// You use property flags to control property behavior and safeguard critical data—such as preventing deletion, renaming, or unintended modification.

// Every key has 3 types of propertie flags

// 1. Writable
// 2. enumerable
// 3. cofigurable


// How to use property flags?
// You set property flags using Object.defineProperty() or Object.defineProperties() to precisely configure writable, enumerable, and configurable settings.

// 1. Writable :
//--------------

// Writable : Deterimines if the property's value can be changed
// If the writable property is true we can update the values in key.
// If the writable property is false we cannot update the values in key.

// 2. enumerable :
//---------------

// Determine if the property can be enumerated in loops or methods like Objects.keys() etc
// If the enumerable property is true, we can see it in loops or methods like Object.keys( etc).
//// If the enumerable property is false, we cannot see it in loops or methods like Object.keys( etc).

// 3. cofigurable :
//-----------------

//Determines if the property  can be deleted or its flags can be modified.
// If the configurable property is true, we can delete or modify the property in Object.
// If the  configurable property is false, we cannot delete or modify the property in Object

// let student ={
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, Srkakulam",
// };
// console.log(student);  // OP ; {name: 'suresh', phone: 8399980, address: 'Palasa, Srkakulam'}


// console.log(Object.getOwnPropertyDescriptor(student,"name")); //To Access key property flag which is in Object // OP  : {value: 'suresh', writable: true, enumerable: true, configurable: true}

// console.log(Object.getOwnPropertyDescriptors(student));   //To Access whole Object it shows every keys Property flags.  // OP : {name: {…}, phone: {…}, address: {…}}

// console.log(Object.keys(student)); // to Access keys in students  // OP : ['name', 'phone', 'address']

// student.name = "suresh y";
// console.log(student.name);

// Object.defineProperty(student, "name",{  //Editing property flags
//     enumerable : false,
//     writable : false,
//     configurable : false,
// });

// Uncaught TypeError: Cannot assign to read only property 'name' of object '#<Object>'

// student.name = "suresh yadam";
// console.log(student.name);

//console.log(Object.keys(student));  // OP :  ['phone', 'address']

// delete student.name;
// console.log(student.name);   // OP :Undefined


//---------------------------------------------------------------
//==================================================================================

// Object.freeze() :
//-----------------

// By using Object.freeze(Objname) we can freeze the object.
// That means we cannot add new properties, we cannot update, modifyor delete old properties in object.
//Prevents any changes to an object, including adding modifying, or deleting properties
// It sets configurable and writable to false for all properties of the object.

// Writable : false
// enumerable : true
// cofigurable : false

// const obj ={name : "john", age : 30};
// Object.freeze(obj)

// obj.name = "deo",
// delete obj.age;
// obj.newprop = "new";
// console.log(obj);

// OP : script.js:120 Uncaught TypeError: Cannot assign to read only property 'name' of object '#<Object>'

//===========================================================================

//Object.seal() :
//---------------

// If we seal the object, We cannot add new properties or we cannot delete old properties,
// but we can update the old properties.
// However, it doesnot disturb the default writable(true).

// Writable : true
// enumerable : true
// cofigurable : false

// const obj ={name : "john", age : 30};
// Object.seal(obj)

// obj.name = "deo",
// delete obj.age;
// console.log(obj);

// OP : script.js:139 Uncaught TypeError: Cannot delete property 'age' of #<Object>

//================================================================================

// Object.preventExtensions() :
//------------------------------

// By using Object.preventExtensions(objname), we cannot add new properties, but we can update  the properties.

// Writable : true
// enumerable : true
// cofigurable : true

// const obj ={name : "john", age : 30};
// Object.preventExtensions(obj)

// obj.age = 30,
// delete obj.name;

// console.log(obj);

//======================================================================================
