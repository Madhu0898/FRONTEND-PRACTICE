// OBJECTS PART5 :

// What we will see and practice in this part.

// 2. Deepcloning
// structured cloning


// 2. Deep cloning :
//--------------------

// It is provided by JavaScript team.

// What is deep cloning?
// Deep cloning creates a completely independent copy of an object, including all nested properties, so changes to the clone don’t affect the original. 
// Deep copy duplicates nested objects properties also.
// Why use deep cloning?
// We use deep cloning to avoid unintended side effects—modifying a copy shouldn’t change the original data in complex or nested structures. 

// How to deep clone?
// You can deep clone an object using methods like 
// 
// 1. structuredClone(...), 
 
// 2. Lodash cloning    _.cloneDeep(...)

//------------------------------------------------------------------------------------------


// 1. structured Cloning :
//-------------------------

//we can deepclone the objects, but functions in objects cannot deepclone.

// Syntax: let targetedObject = structuredClone(sourceObject);

// Both the spread operator and Object.assign() perform a shallow copy, meaning nested objects are still reference, not deplicated.
// let student ={
//     name : "suresh",
//     phone :8399980,
//     address : "Palasa, Srikakulam",

// wish() {
//     console.log("Happy birthday");
//     console.log("Baga chadhuvuko");
// }
// }

//-------------------------------------------------------------------------------
// let student ={
//     name : "suresh",
//     phone :8399980,
//     address : { city : "Palasa", 
//                 district : "Srikakulam",
//              },
// // wish() {
// //     console.log("Happy birthday");
// //     console.log("Baga chadhuvuko");
// // },
// };

// let student1 = structuredClone(student);

// console.log(student1);  //{name: 'suresh', phone: 8399980, address: {…}, wish: ƒ}
// student1.name = "john jigiri";  
// console.log(student.name);  // suresh
// console.log(student1.name);  // john jigiri
// student1.address.city = "Palasa, kasibugga";
// console.log(student.address.city);  // Palasa
// console.log(student1.address.city);  // Palasa, kasibugga

// let student3 = structuredClone(student);  
// console.log(student3);  // {name: 'suresh', phone: 8399980, address: {…}}address: {city: 'Palasa', district: 'Srikakulam'}name: "suresh"phone: 8399980[[Prototype]]: Object

//-------------------------------------------------------------------------------------------------

// 2. Lodash clonning :
//--------------------

//It is not provided by JavaScript team.
// It is a library every on ewill use it in projects.

// What is Lodash’s cloning?
// Lodash provides _.clone() for shallow copying and _.cloneDeep() for full, recursive (deep) copying of values. 

// Why use Lodash’s cloning?
// It's a reliable, widely used utility that handles copying of complex data—including nested objects and circular references—without reinventing the wheel. 

// How to use Lodash’s cloning?
// Use _.clone(value) for a quick shallow copy and _.cloneDeep(value) for a thorough, nested clone. 

//-------------------------------------------------------------------------------------------------------
// | Lodash Method       | Cloning Depth | When to Use                                                  |
// | ------------------- | ------------- | ------------------------------------------------------------ |
// | _.clone()           | Shallow copy  | Quick, lightweight copies (flat data)                        |
//-----------------------|---------------|--------------------------------------------------------------|
// | _.cloneDeep()       | Deep copy     | Full independence from original (nested/circular references) |
//-------------------------------------------------------------------------------------------------------


// Arrays :
//---------
// An array in JavaSacript can store multiple values in a single variable.
// These values can be of any type, such as numbers, strings, objects, or even arrays.

// creating an array.

// let fruits = ["banana", "apple","cherry"];

// // Accessing eelements using their index.

// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);

//-----------------------------------------------


//Task 1 :
//---------


// let dhoni = {
//     Name : "Mahendhra Singh Dhoni",
//     Age : 42,
//     "is he captain cool?" : true,
//     "Teams he has played" : ["India", "CSK"],
//     statistics : {
//         Matches : 538,
//         Runs : 17266,
//         Centuries : 16,
//     },
//     retire() {
        
//         return`${this.Name} retired from international Cricket in 2020`;
    
//     }
    
// };

// dhoni.retire();
// console.log(dhoni); // {Name: 'Mahendhra Singh Dhoni', Age: 42, is he captain cool?: true, Teams he has played: Array(2), statistics: {…}, …}
// // console.log(dhoni.retire());  // (Mahendhra Singh Dhoni retired from international Cricket in 2020.

// console.log(dhoni.Name);  // Mahendhra Singh Dhoni
// console.log(dhoni.statistics.Runs);  // 17266
// console.log(dhoni["Teams he has played"][0]);   // India
// console.log(dhoni.retire());  // Mahendhra Singh Dhoni retired from international Cricket in 2020

//-----------------------------------------------------------------------------------------------


//Task 1 :
//---------

// let calculator = {

//     add (a, b){
       
//         return a+b;

//     },
//     substract (a, b){
//      return a-b;

//     },

//     multiply (a, b){
//         return a * b;

//     },
// }; 
// console.log(calculator.add(5, 3));
// console.log(calculator.substract(10, 4));
// console.log(calculator.multiply(3, 7));

//-----------------------------------------------------------------------

// Inserting new Element in array :
//---------------------------------

// let friends = ["vishnu", "murali"];
// console.log(friends);  // OP :  ['vishnu', 'murali']
// friends.push("govindh"); // NOTE: Inserting an elemnet in array.
// console.log(friends);  // OP : ['vishnu', 'murali', 'govindh']
// console.log(friends[2]);  // OP : govindh

//-----------------------------------------------------------------

let library = {
    name : "Suresh Library",
    books : [],
    totalBooks : 0,
    addbooks (title){
        this.books.push(title);  // NOTE : inserting method parameters into an Empty Array.
        this.totlaBooks=this.totalBooks--;  // NOTE : Adding totalBooks how many times we are calling, we called 3 times. so it is 3

    },
}
console.log(library);  // OP : {name: 'Suresh Library', books: Array(0), totalBooks: 0, addbooks: ƒ}
console.log(library.books);  // OP : []
console.log(library.totalBooks);  // OP : 0
library.addbooks("Python in 11 hours");
library.addbooks("C Programming in 18 hours");
library.addbooks("JavaScript in 25 hours");
console.log(library.books);    //NOTE : // OP : (3) ['Python in 11 hours', 'C Programming in 18 hours', 'JavaScript in 25 hours']
console.log(library.totalBooks);  // OP : 3

