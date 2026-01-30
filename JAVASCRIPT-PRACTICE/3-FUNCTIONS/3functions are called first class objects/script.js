"use strict";

// What we will see and practice in this part

// Why functions are called first class objects?
// functions are called first class objects because they can be :
// Assigned to variables.
// Passed as arguments.
// Functions Returns other functions.

// Why functiions are called objects in JavaScript?


//------------------------------------------------------------------------

// Most asked interview program

// console.log(a); // undefined

// var a = 10;
// {
//     function a(){
//         console.log("Hello");

//     }
//     console.log(a);  // function a() {console.log("Hello");}
     
//     //var a = 20;
    
// }
// console.log(a); // 10

//----------------------------------------------------------------------------------------


// let multiplication = function(a,b){
//     return a*b;

// };
// let exchange = multiplication(10, 20);
// console.log(exchange);

//-------------------------------------------------------

// Functions Assigned to variables:
//----------------------------------

// Also we can pass an existing function as arguments :

// function greet(name) {
//     console.log(`Hello, ${name}`);

// }
// greet("suresh");  // Hello suresh

// function add (num1,num2,num3, ...restOftheparameters){
//     console.log(restOftheparameters);   // (3) [40, 50, 60]
//     return num1 +num2 +num3;

// };
// console.log(add(10,20,30,40,50,60));  // 60 

// let multiplication1 = function(num1,num2, greetFun){
//     greetFun(`I am multiplying these number : ${num1}, ${num2}`)  //Hello, I am multiplying these number : 10, 20
//     return num1 * num2;

// };

// console.log(multiplication1(10,20, greet));  // 200


//-------------------------------------------------------------------------------------

// Functions Passed as arguments:
//-------------------------------

// We can Also create the empty (Anonymous) function as argument :

// function greet(name) {
//     console.log(`Hello, ${name}`);

// }
// greet("suresh"); 

// let multiplication1 = function(num1,num2, greetFun){
//     greetFun(`I am multiplying these number : ${num1}, ${num2}`)  //Hello, I am multiplying these number : 10, 20
//     return num1 * num2;

// };

// console.log(multiplication1(10,20, function(msg) {
//     console.log("I am calling");  // I am calling
//     console.log(msg);  // I am multiplying these number : 10, 20
// })
// );

//-------------------------------------------------------------------------------

// Functions Returns other functions:
//-----------------------------------

// Function can return anything if it is number, string, object, function also :


//Function can return anything if it is number, string, object.
// function mydetails() {
    
//   return `2, "Hii", {
//     name : "suresh"
//   },`
// }

// let myresult = mydetails();
// console.log(myresult);

//-------------------------------------------------------------------------------------

// Function can return function also

// function mydetails() {
//     function myfunction(){
//         console.log("myfunction");
        
//     }
//   return myfunction;
// }

// let myresult = mydetails();
// console.log(myresult);    //  ƒ myfunction(){console.log("myfunction");}

// console.log(myresult()); 
// // OP : myfunction 
// // OP : undefined

//==============================================================================================

function simpleGa() {
    console.log("JavaScript is very simple");
    
}
simpleGa.discription = "This function is used to teach functions"  // We can add a properties to the function because it is an Object.
console.log(typeof simpleGa);  // function
console.log(simpleGa instanceof Function);  // true
console.log(simpleGa.discription);  // It shows property message in the function // OP : This function is used to teach functions
console.log(simpleGa.name);  // It shows name of the function // OP : simpleGa
console.log(simpleGa.length);  // It shows how many parameters in a function // OP : 0

