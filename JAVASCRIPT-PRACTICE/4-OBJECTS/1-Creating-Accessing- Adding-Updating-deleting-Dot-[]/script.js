// OBJECTS-PART1 :

// What we will see this topics and Practice Session in this Part

// Creating objects using object literals{}
// Accessing objects information using dot notation.
// Adding/updating/deleting object properties by using dot operator.
// Accessing object inforation using square bracket[]

//Es6 Class Syntax
//-------------------------------------------------------------------------

// Non primitive data types :
//-------------------------

// Objects :-
//----------

// Object is an entity (thing) that has state and behaviour.
// or
// Object is a collection of key-value pairs.

// objects are unordered collection of key-value pairs.

// key should be string(99.9%) or symbol.

// key can be anythimg that is coercible to string.(if we provide any type of key automatically it will convert in to string)

// if we provide any type of key automatically it will convert in to string.
// That means type coersion takes place to convert any anthing to string.

// let funObject = {
//     1 : "suresh",
//     2 : undefined,
//     3 : "Vishnu vardan",
//     4 : "awami ganesh",
//     null : 100,
//     undefined : "urike",
//     true : "edi kuda",
//     false : "sarada",
//     for : "hi",
//     50 : "fifty fifty",
// };

// console.log(funObject);
//------------------------------
// value can be anything(string, number, boolean, null, undefined, bigint, symbol, function,array, object etc).

//Combination of key : value is called as Property.

//INstance Property means A property which is present in object.
//INstance Method means A Updated property which is present in object.

////Static property means A Fixed Common property which is present in object.
//Static Method means A Fixed Common Updated property which is present in object.

//JavaScript has a lot of built-in-objects are there.

// We use functions to represent Behaviour.

//---------------------------------------------------------------------------------------------

//Only for calrity we go with one primitive example

//eg:

// let name = "suresh";
// let phone = 8399980;
// let address = "Palasa, Srikakulam";

// console.log(name);
// console.log(phone);
// console.log(address);
// console.log(typeof name);
// console.log(typeof phone);
// console.log(typeof address);

// phone = 83999981;
// console.log(phone);
// console.log(`${name} is from ${address}`);

// At any point of time, Primitive data types can store/represent only single thing/value.

//----------------------------------------------------------------------------------

// At any point of time, non Primitive data type(object) can store/represent multiple thing/values.

//  Below example is used to show a refference for how to write a Object by using Oject Leteral Syntax.

// let student1 = {
//     name : "suresh",                    // here name is state and "suresh" is behaviour and also state and behaviour is called as property.
//     phone : 8399980,
//     address : "Palasa, Srikakulam",
// };

//  console.log(this.student1);      //  OP : undefined

//  console.log(student1);           //  OP : {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}

// we can write objects in more advanced way written in below\

//----------------------------------

// let student1 = {
//     name : "suresh",                    // here name is state and "suresh" is behaviour and also state and behaviour is called as property.
//     phone : 8399980,
//     address : "Palasa, Srikakulam",
// };

//Above example with 3 properties

//-------------------------------------

//Empty property
//-------------
//Every Object has a prototype property (Empty Object is called prototype property).

//Two ways to create a Empty Object

//By using Object leteral
// let student1 = {

// }

//------

//By using Object constructor

// const obj1 = new Object();

// console.log(obj1);

// Above example is with zero properties this is called as empty properties.

//---------------------------------------------------

// Every property has 3 types of properties

// 1. Writable
// 2. enumerable
// 3. cofigurable

//------------------------------------------------------------

// 1. Writable :-
//--------------

//--------------------------------------------------

//---------------------------------------------------------------------

// Built-in-objects:
//-------------------

// Autoboxing: When you try to access a method or property(like calling.touppercase() on a string), JavaScript internally wraps the primitive in a corresponding built-in-object for the duration of the operation is called Autoboxing

// Built-in objects for primitive data types:

// number  ===> Number
// string  ===> String
// boolean  ===> Boolean
// null
// undefined
// bigint ===> Bigint
// symbol  ===> Symbol

//---------------------------------------

//eg:

// let name = "suresh";

// console.log(name.toUpperCase());  // OP: SURESH

//--------------------------------------------------------

// let str = "hello";
// console.log(str.length);  // OP: 5

// // What actually happens internally to access a method or property is :

// let temp = new String("hello");    //Temporary object wrapper
// console.log(temp.length);        // 5
// temp = null     // The wrap is discarded

// console.log(typeof temp);   // OP: object

//------------------------------------------------------
//=================================================================================

// we can create objects in more advanced way written in below.

//Ther are 8 ways to create Objects :
//----------------------------------

// 1. Object literal syntax.
// 2. Object constructor.
// 3. Object's create method
// 4. Function constructor
// 5. Function constructor with prototype
// 6. Object's assignment methos
// 7. ES6 Class syntax
// 8. Singleton pattern

//-----------------------------------------

// 1. Object literal syntax :-
//----------------------------

// There are two ways to  Access, Update, Add, Dlete the Information or values or properties in object.

// 1. dot operator(. Dot notation)
// 2. Square brackets[]

//-----------------------------------

// 1. dot operator(. Dot notation) :
//---------------------------------

// We use dot notation to access, chaeck, add, update, dalete the values which are in object.

// Property names Starts with Numbers
// Dot notation doesnot support property names that begin with numbers.

// dot operator Dynamically not supported.

// How to access the information from an object?
//----------------------------------------------

// By using dot operator.

// let student1 = {
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, Srikakulam",
//     city : "kkjdn"
// };

//console.log(student1);

//  console.log(`${student1.name} is from ${student1.address}`);    //OP :  suresh is from Palasa, Srikakulam

//  console.log(student1.city);                                 // OP: undefined  // Note : Accessing a property that doesnot existing on the object will return undefined.

//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//How to check whether key is present in object or not?
//-----------------------------------------------------

// let student1 = {
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, Srikakulam",
//    // city : "kkjdn"
// };

// if (student1.city === undefined){
//     console.log("city key is not available in student1 object");

// }else{
//     console.log(student1.city);
// }

//--------------------------------------------------------------------------------

// How to update values in an object?
//-----------------------------------

// let student1 = {
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, Srikakulam",

// };

// student1.phone = 8399981;

// console.log(student1.phone);
// console.log(student1);

//--------------------------------------------

// HOw to add new properties to an object?     // student1.gender = "M";
//--------------------------------------------------------------------------

// There are two ways to add new property in object.

//1. Adding a property directly in the object:

// By using this dirctly adding key with(,) there is a benifit is updating only one line of code by using , in the end of last property.
// Hanging commas is very important Always make sure that a comma (,) is written at the end of last property.
// By using Prettier Extension(Tool) it automatically add Hanging comma at the end of last property in object

// let student1 = {
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, Srikakulam",
//     gender : "M",

// };
// console.log(student1);

//------------------------------------

//2. Adding a new property in object By using dot operator:

// let student1 = {
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, Srikakulam",

// };
// student1.gender = "M";
// console.log(student1);

//------------------------------------------------------------------

// How to delete a property in a object?   // delete student1.gender;
//------------------------------------------------------------------------

// let student1 = {
//     name : "suresh",
//     phone : 8399980,
//     address : "Palasa, Srikakulam",
//     gender : "Nzb",

// };

// delete student1.gender;
// console.log(student1);  // OP: {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}address: "Palasa, Srikakulam"name: "suresh"phone: 8399980[[Prototype]]: Object
// console.log(student1.gender); //OP: undefined

//=========================================---------------------------------------------------------------------

// 2. Square brackets[] :
//-----------------------

// Accessing information from an object by using square brackets[] :
//-----------------------------------------------------------------

// We us Square brackets[] When the Property Names with Special Characters or spaces.

// If the property name contains spaces, hypens, or other special characters, you must use square brackets notation[].

// key can be anything that is coercible to string.
// if we provide any type of key automatically it will convert in to string.
// That means type coersion takes place to convert any anthing to string.

// let funObject = {
//     1 : "suresh",
//     2 : undefined,
//     3 : "Vishnu vardan",
//     4 : "awami ganesh",
//     null : 100,
//     undefined : "urike",
//     true : "edi kuda",
//     false : "sarada",
//     for : "hi",
//     50 : "fifty fifty",
// };
// console.log(funObject);
// console.log();

//------------------------------------------------------

// let patient = {

//     height : 162,
//     weight : 62,
//     "first Name" : "Pramila",
//     "last-name" : "k",
//     123 : "Numeric key",

// }
// console.log(patient);
// console.log(patient["first Name"]);
// console.log(patient["last-name"]);
// console.log(patient[123]);
// console.log(patient["123"]);

//-----------------------------------------------------------------------------

// const key = prompt("enter which key you want? number or age? ");

// console.log(key);
// const person = {
//     name : "Madhu",
//     age : 25,

// }
// console.log(person.key);  // OP : undefined

// console.log(person[key]);  // OP :  we use console.log(object[variable]);To access object properties in dynamically.

//-----------------------------------------------------------------------------------------------------------------------------

// DIFFERENCE BETWEEN ( . DOT NOTATION ) AND ( SQUARE BRACKETS [] ) :
//-------------------------------------------------------------------

//    |--------------------------------------------------------------------------------------------------------------------------|
//    | Feature          |               Dot Notation                         |           Square Brackets notation               |
//    |--------------------------------------------------------------------------------------------------------------------------|
//    |Property name     | It cannot access the keys which start with         |  It cannot access the keys which start with      |
//    |rules             | spaces, hypens, special characters or numbers.     |  spaces, hypens, special characters or numbers.  |
//    |----------------------------------------------------------------------------------------------------------------          |
//    |Dynamic property  |        Not supported                               |   Fully Supported                                |
//    |access            |                                                    |                                                  |
//    |--------------------------------------------------------------------------------------------------------------------------|

//==========================================================================================================================================================

//8. ES6 Class syntax :-
//----------------------

// Object is an entity (thing) that has state and behaviour.

// student1 = {
//     name : "suresh",           // here name is state and "suresh" is behaviour and also combination of state : behaviour, is called as property.
//     phone : 8399980,
//     address : "Palasa, Srikakulam",
// };

//  console.log(student1);

// Above Example is only to understand about state, behaviour an property
//-----------------------------------------------------

// SYNTAX OF TO CREATE AN OBJECT BY USING CLASS :
//---------------------------------------------

// class classname{

//     static state3 = "static defines common properties"        //static property(Fixed common states) // we can access static properties by console.log(classname.statename)
//     constructor(state1,state2,state3,){

//         this.state1 = state1;                              // instance property(states in class) // we can access instance properties by console.log(objectname.statename)
//         this.state2 = state2;
//         this.state3 = state3;

//    }
//    updatestate2(newstate2){               // upddating instance property by using instance method
//     this.state2 = newstate2;             // we can access instance property by console.log(objectname.statename)
//    }

//    static getstate3(){                    // upddating static property by using static method
//     return classname.state3               // we can access static Method by console.log(classtname.getstatename)
//    }

// }

// // //Object creation / Instatation(creating an instance of the class)
// let objectname = new classname(1,"hii",2,)
// console.log(objectname);

// // //Accessing objects information and instance properties by using (dot operator)
// console.log(objectname.state1);     // Aslo we can see the values(behaviours) in the user console.
// console.log(objectname.state2);     // Aslo we can see the values(behaviours) in the user console.
// console.log(objectname.state3);     // Aslo we can see the values(behaviours) in the user console.

// // //checking object type
// console.log(typeof objectname);        // typeof is used to see the typeof datatype.

// // //checking object in class by instanceof
// console.log(objectname instanceof classname);  //instanceof is used to see object belongs to perticular class, if it shows true it belongs to that class, if it shows false it doesnot belongs to that class

// // //accessing static properties can be directly accessed using built-in-object (class).
// console.log(classname.state3);

// // //accessing static methods can be directly accessed using built-in-object (class).
// console.log(classname.getstate3);

// // //accessing instance properties using the instance created.
// console.log(objectname.state2);

// ////accessing instance methods using the instance created.
// console.log(objectname.updatestate2);

//---------------------------------------------------------------------

// class student {

//     static address = "Palasa, Srikakulam";
//     constructor(name, phone, address,) {

//         this.name = name;
//         this.phone = phone;
//         this.address = address;
//          //console.log(student);
//     }
// }
//  console.log(student);

// let student1 = new student("suresh", 8399980, "Palasa, Srikakulam",);
// let student2 = new student("Madhu", 8399980, );
// let student3 = new student("SASI", 8399980, "Palasa, Srikakulam",);

//  console.log(student1);
//  console.log(typeof student1);
//  console.log(student1 instanceof student);
//  console.log(student2);
//   console.log(student3);

//-------------------------------------------------------------------------
