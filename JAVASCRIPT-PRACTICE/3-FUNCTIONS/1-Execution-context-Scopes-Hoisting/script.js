//EXECUTION CONTEXTS :
//--------------------

// 1.Global execution context(GEC) :
//-----------------------------

// The GBC is the foundation of JavaScript execution.
// It is responsible for setting up the global scope and creating the global object(window)
// Only one GBC exists, but multiple Function Execution Contexts can be created during runtime.
// Execution contexts are created when the JavaScript  runs a script or function.
// Automatoically created when the JavaScript engine starts executing a script.
// There is only one global execution context oer program.
// An execution context is the environment in which JavaScript code is executed. It determined what code can be access and how variables and functions are managed.

// 1.1 Global Scope Creation:
//------------------------
// Established the Global scope
//Declares variables and functions at the top level of the program.

// console.log(username);
// var username = "suresh";
// let marks = 90;
// const discount = 50;
// welcome();
// const greet = function () {
//     console.log("Hi");
// };
// function welcome(){
//     console.log("Welcome");
// }

// 1.2 Global Object Creation :
//-------------------------

// A global object is created as(window in browsers, global in Node.js)
//All global variables and functions becomes properties of this object.

// console.log(username);
// var username = "suresh";
// let marks = 90;
// const discount = 50;
// welcome();
// const greet = function () {
//     console.log("Hi");
// };
// function welcome(){
//     console.log("Welcome");
// }
// console.log(window);    // we can see the objects by Printing windows.

//---------------------------------------------------------------------------------

// 1.3 Global Object Behaviour :
//-----------------------------

// When variables are deckaredd using var in the gkobal scope, they are added as proprties of the global object (window in browsers or global in Node.js).

// However, variables declared with let and const are block-scoped and are not added to the global object.

//  Global Object Behaviour Using var

// var globalVar = "I am var";
// console.log(window.globalVar);      //I am var
//----------------------------

//  Global Object Behaviour Using Let

// let globalLet = "I am let";
// console.log(window.globalLet);     //undefined
//------------------------------

//  Global Object Behaviour Using Const

// const globalConst = "I am const";
// console.log(window.globalConst);    //undefined

//-------------------------------------------------

//  Global Object Behaviour Using function declaration

//Added to the window object if defined in the global scope.
// They are hoisted, meaning they are available before the point in the code where they are declared.

// function sayHello() {
//     console.log("Hello");
// }

// console.log(window.sayHello);     //ƒ sayHello() {console.log("Hello");}
// sayHello();                      //Hello

//-------------------------------------------------------

//Global Object Behaviour Using function expression

// Not Added to the window object, even if defined in the global scope.
// function expression are not hoisted, they are only available after the point in the code where they are defined.

// const greet = function() {
//     console.log("Hii");
// }

// console.log(window.greet);     // undefined
// greet();                      //Hii

//-------------------------------------------------------

// 1.4 this binding :
//-----------------

// In the global execution context, this refers to the global object.

// window always refers to the global object in a browser.
// this depends on how the function is called.

// const greet = function() {
//     console.log("Hii");
// }

// console.log(window.greet);     // undefined
// greet();                       //Hii
// console.log(this);
// console.log(window === this);   //true

//==============================================================

// 2. Function Exection context (FEC) :
//-------------------------------------

// Created every time a function is called.
//Each function call gets its own execution context after calling a functuion.

// 3. Eval Execution Context(EEC) :
//--------------------------------

// Created when the eval{} is used to execute a string of JavaScript code

//==========================================================================================
//==================================================================================================

//Functions:
//-----------

///What?

//In JavaScript, a function is a block of reusable code that performs a specific task. You can give it inputs (parameters), run it when needed, and optionally send back an output (return a value)

// A function in JS is a reusable block of code designed to perform a specific task.

//It can take input (called parameters), perform operations and optionally return an output.

//----------------------------------------------------------------------------------------------------------

// Why use functions?

// Reusability: Write the logic once and call it multiple times across your code—no repetition.

// Modularity & readability: Break down complex problems into smaller, easier-to-understand parts

// Encapsulation & abstraction: Hide implementation details inside; expose only what’s needed through(via) a simple interface

// Maintainability & testing: Smaller units are easier to debug, modify, and test independently

//--------------------------------------------------------------------------------------------------------------------------------

//How?

// WE have some methods to create a function.

// 1. Function declaration.
// 2. Function expressions.
// 3. Arrow functions.

// NOTE:
// # Functions are values . they can be assigned, copied or feclared in any place of the code.
// # If the function is declared as a seperate statement in the main code flow, that's called "Function Declaration".
// # If the function is created as a part of an expression, it's called a "Function Expression".
//-------------------------------------------------------

// 1. Function declaration :
//--------------------------

//What?
//If the function is declared as a seperate statement in the main code flow, that's called "Function Declaration".

// Function delcerations can be used before their declarations.

//Remainder:
//   Variables declared with var can be used before their declaration.
//   Variables declared with let and const can not be used before their declaration.

//How?

//Function Declarations :Entire function declarations are hoisted, so they can be called before their defination.

//Syntax for Function delcerations:
//---------------------------------

// function funName(){
//     statements...
// }
// funcName();    //Running a function or Executing a function

//-----------------------------------------------------------------------

//   Variables declared with var can be used before their declaration.

// var sureshAge, hareeshAge, nareeshAge;

// sureshAge=Number(prompt("what is your Age?"));
// console.log(`suresh age is : ${sureshAge}`);
// thankyouMessage();

// nareeshAge=Number(prompt("what is your Age?"));
// console.log(`nareesh age is : ${nareeshAge}`);
// thankyouMessage();

// hareeshAge=Number(prompt("what is your Age?"));
// console.log(`hareesh age is : ${hareeshAge}`);
// thankyouMessage();

// function thankyouMessage(){
//     console.log("Thankyou for answering");
//     console.log("Please subscribe to our sureshtech's channel");
//     console.log("Love from Srikakulam");
// }
// thankyouMessage();

//-----------------------------

//   Variables declared with let and const can not be used before their declaration.

// let sureshAge, hareeshAge, nareeshAge;

// sureshAge=Number(prompt("what is your Age?"));
// console.log(`suresh age is : ${sureshAge}`);
// thankyouMessage();

// nareeshAge=Number(prompt("what is your Age?"));
// console.log(`nareesh age is : ${nareeshAge}`);
// thankyouMessage();

// hareeshAge=Number(prompt("what is your Age?"));
// console.log(`hareesh age is : ${hareeshAge}`);
// thankyouMessage();

// function thankyouMessage(){
//     console.log("Thankyou for answering");
//     console.log("Please subscribe to our sureshtech's channel");
//     console.log("Love from Srikakulam");
// }

// thankyouMessage();

//--------------------------------------------------------------------------------------

// 2. Function expressions :
//--------------------------
//What?

// # If the function is created as a part of an expression, it's called a "Function Expression".

// Expression is any piece of code that produces a value when evaluated.

// Literal:
//           A litearl is a fixed value written directly in the code, such as numbers, strings, arrays and objects.
// All literals are called expressions.

//Function experssions cannot be used before their declaration.

//------------------------------

//how ?

//Function Expressions: Only the variables name is hoisted, not the assignment. This means function expressions using var, let, or const are not callable before their declaration.

// Syntax for Function Expression:
//--------------------------------

// Variable(var, let, const) funName = function(){
//     statements...
// }
// funName();

//-------------------------------------------------

// let sureshAge, hareeshAge, nareeshAge;

// let thankyouMessage = function () {
//     console.log("Thankyou for answering");
//     console.log("Please subscribe to our sureshtech's channel");
//     console.log("Love from Srikakulam");
// }

// sureshAge=Number(prompt("what is your Age?"));
// console.log(`suresh age is : ${sureshAge}`);
// thankyouMessage();

// nareeshAge=Number(prompt("what is your Age?"));
// console.log(`nareesh age is : ${nareeshAge}`);
// thankyouMessage();

// hareeshAge=Number(prompt("what is your Age?"));
// console.log(`hareesh age is : ${hareeshAge}`);
// thankyouMessage();

//-------------------------------------------------------------------------------------

// In most cases when we need to declare a function, a Function declaration is Preferable.
// Because it is visible prior to the declaration itself. That gives us more flexible in code organization, and is usually more readable.
// We should use a function Expression only when a Function Declaration is not fit for the task.

//------------------------------------------------------------------------------------------------------------------------------------------------------

// Temporal Dead Zone:
//--------------------

// The temporal Dead zone (TDZ) In JS is a term  used to describe the period of time during which variables declared with let or const exist but are not accessible.

//---------------------------------------------------------------------------------------------------------------------------

//PASSING PARAMETERS IN FUNCTION:
//-------------------------------

// let sureshAge, hareeshAge, nareeshAge;
// console.log(thankyouMessage);
// sureshAge=Number(prompt("what is your Age?"));
// thankyouMessage("suresh",sureshAge);

// nareeshAge=Number(prompt("what is your Age?"));
// thankyouMessage("nareesh", nareeshAge);

// hareeshAge=Number(prompt("what is your Age?"));
// thankyouMessage("hareesh", hareeshAge);

// function thankyouMessage(name,age){
//     console.log(`${name}'s age is : ${age || "NOT Entered" } `);
//     console.log("Thankyou for answering");
//     console.log("Please subscribe to our sureshtech's channel");
// }

//-------------------------------------------------------------------------------

//SMALL TASK1 :
//-----------

// let sureshAge, hareeshAge, nareeshAge;
// let currenttotalage = 0;

// console.log(fname);

// sureshAge=Number(prompt("What is your age?"));
// fname("suresh",sureshAge);

// hareeshAge=Number(prompt("What is your age?"));
// fname("hareesh",hareeshAge);

// nareeshAge=Number(prompt("What is your age?"));
// fname("nareesh",nareeshAge);

// function fname(name, age){
//     console.log(`${name}'s age is : ${age|| "Not Entered"}`);

//     currenttotalage = currenttotalage + age;
//     console.log(`Current total age is ${currenttotalage}`);

//     console.log("Thank you for answering");
//     console.log("Please subscribe to our channel");

// }
// console.log(`Total age is ${currenttotalage}`);

//-----------------------------------------------------------------------------------

//SMALL TASK2 :
//-----------

// let sureshAge, hareeshAge, nareeshAge;
// let currenttotalage = 0;

// console.log(fname);

// sureshAge=Number(prompt("What is your age?"));
// fname("suresh",sureshAge);

// hareeshAge=Number(prompt("What is your age?"));
// fname("hareesh",hareeshAge);

// nareeshAge=Number(prompt("What is your age?"));
// fname("nareesh",nareeshAge);

// function fname(name, age){
//     console.log(`${name}'s age is : ${age|| "Not Entered"}`);

//     currenttotalage = currenttotalage + age;
//     let eligibleForDL = age > 18;

//     if (eligibleForDL){
//         console.log(`${name}, You will get driving license`);

//     }else {
//         console.log(`${name}, You need to wait for ${18-age}`);
//     }
//         console.log(`Current total age is ${currenttotalage}`);
//     console.log("Thank you for answering");
//     if (eligibleForDL){
//     console.log("Please subscribe to our channel");
// }

// }
// console.log(`Total age is ${currenttotalage}`);

//----------------------------------------------------------------------------------

//SCOPE :
//-------

//Scope of a thing ( Variable, Function, Object) refers to the context in which that is accessible.

// It determines where a variable, function or object is  available for use in your code.

// There are 7 types of scopes are in Functoions.

// 1. Global Scoope
// 2. Function Scope
// 3. Block Scope(Es6 and later)
// 4. local Scope
// 5. Lexical Scope
// 6. Module Scope
// 7. Script Scope

//----------------------------------
// 1. Global Scoope :
//-------------------

//what?
// Global scope is the outermost level in JavaScript where variables and functions declared outside any other block or function are accessible anywhere in your code
//or
// Variables declared outside any function or block are in the Global Scope and can be accessed from anywhere in the program

// Miniise the use of global variables to avoid conflicts and unexpected behaviour.

//  Why use Global Scope?
// Use it when a variable or function needs to be accessible from anywhere, across functions or code blocks.

// How to use Global Scope in JavaScript?
// Declare with var, let, or const at the top level (outside any function or block), or assign directly to window (browser) or globalThis to create global.

//Eg:-

// let username = "suresh";
// let password = "12345";

// {
//     let a = 10;
//     let b = 20;
//     console.log(a + b);
// }

// function isvalidUser() {

//     if (username =="suresh" && password == "13245"){
//         console.log("valid user");
//     }else{
//         console.log("wrong Credentials");
//     }
// }

//----------------------------------------------------------------------------

// let username = "suresh";
// let password = "12345";

// {
//     let a = 10;
//     let b = 20;
//     console.log(a + b);
//     console.log(username);
// }

// function isvalidUser() {

//     if (username =="suresh" && password == "13245"){
//         console.log("valid user");
//     }else{
//         console.log("wrong Credentials");
//     }
// }
// isvalidUser();

//-------------------------------------------------------------------

// 2. Function Scope :-
//-----------------
//What?

//Function Scope By using var variable.(var variable can access the Variables from outside which are inside a Function or Block.)
//----------------------------------

// Variables declared with var are scoped to the entire function in which they are defined.

// var doesnot have block scope, it is function-scoped.

// //eg:-

// let username = "suresh";
// let password = "1234";

// {
//     var a = 10;
//     var b = 20;
// }
// console.log(a + b);

// isvalidUser();

// function isvalidUser() {
// var isadmin = false;
//     if (username =="suresh" && password == "12345"){
//         console.log("valid user");
//         isadmin = true;
//         var allowFullAccess= true;
//     }
//         console.log(isadmin);
//         console.log("Full Access", allowFullAccess);

// }

//==================================================================================

// 3. Block Scope (Es6 and later) :-
//--------------------------------

//Block Scope By using let, const variables.(let, const variables couldnot access the Variables from outside which are inside a Function or Block.)
//-----------------------------------------

// Variables declared with let or const are scoped to the block in which they are defined.

//why?

// Block scope avoids unintentional variable access or name clashes by keeping temporary and loop-specific variables confined to only where they’re needed, thus reducing bugs and improving clarity

//---------------
//how?

//eg:-

// let username = "suresh";
// let password = "12345";

// {
//     let a = 10;
//     let b = 20;
//     console.log(a,  b);
//     console.log(password);
//     //console.log(a + b);      //first line no 366 then try line no 364
// }
// console.log(a + b);           //first line no 366 then try line no 364
// function isvalidUser() {
// console.log("inside function", a, b);
// let isadmin = false;
//     if (username =="suresh" && password == "13245"){
//         console.log("valid user");
//     }else{
//         console.log("wrong Credentials");
//     }
// }
// --------------------

// | Use Case | One‑Line Purpose                                    | Example Highlight                     |
// | -------- | --------------------------------------------------- | ------------------------------------- |
// | **What** | Variables visible only inside `{…}`                 | `{ let x = 10; /* … */ }`             |
// | **Why**  | Prevents name collisions, limits lifetime           | Separate `i` per loop                 |
// | **How**  | Declare inside blocks via `{…}` using proper syntax | `let`/`const` in JS, local block in C |

//---------
//=========================================================================================================

// 4. Local Scope :
//-----------------
//What?

//Local scope is when a variable or function parameter is defined inside a function or block, making it accessible only within that function or block.
//or
// Variables declared inside a function, block, conditional statements or loop are local to that block of code only.
//Local varibles cannot be accessed outside their local scope.

//------
// Why use Local Scope?
// We use local scope to isolate variables, avoid naming conflicts, ensure temporary lifetimes, and improve modularity and maintainability.
//or
//Why do we use local scope?
// We confine variables to the smallest scope to avoid name collisions, enforce modularity and encapsulation, and free memory once the scope ends.
// Benefits illustrated:
// Name reuse without collision:
//eg:-
// function g() { let a = 1; console.log(a); }
// function h() { let a = 2; console.log(a); }
// g(); h(); // prints 1, then 2

//-----
// How do we use local scope?
// We obtain local scope by declaring variables inside functions or blocks—e.g. inside def or function bodies, inside {} with let/var in JS, or inside {} in C.
// Examples:

// Function-local variable (JavaScript):

//eg:-
// function show() {
//   let name = "Alice";  // local
//   console.log(name);
// }

//-------------------

//eg:-

// let username = "suresh";
// let password = "12345";

// {
//     let a = 10;
//     let b = 20;
//     console.log(a,  b);
//     console.log(password);
//     console.log(a + b);
// }
//
// function isvalidUser() {
// console.log("inside function", a, b);
// let isadmin = false;
//     if (username =="suresh" && password == "13245"){
//         console.log("valid user");
//     }else{
//         console.log("wrong Credentials");
//     }
// }
// isvalidUser(isadmin);

//===================================================================================

// 5. Lexical Scope: means Physical placement of code.
//-----------------

// A function's scope is determined by its position in the code, not by where it is called.

// Inner functions have access to variables in their outer function.

// When JavaScript tries to access a variable, it starts from the current scope and goes outward until it finds the variable(or throws a RefferenceError if not found.)

//eg1:-

// Inner functions have access to variables in their outer function.

// let username = "suresh";
// let password = "1234";

// {
//     var a = 10;
//     var b = 20;
// }
// console.log(a + b);

// isvalidUser();

// function isvalidUser() {
// var isadmin = false;
//     if (username =="suresh" && password == "12345"){
//         console.log("valid user");
//         isadmin = true;
//         var allowFullAccess= true;
//     }
//         console.log(isadmin);
//         console.log("Full Access", allowFullAccess);

// }

//--------------------

//eg2:
//Scope chain:

// When JavaScript tries to access a variable, it starts from the current scope and goes outward until it finds the variable(or throws a RefferenceError if not found.)It is also called as Scope chain.

// let globalvar = "I am in the global scope.";

// function outerFunction(){
//     let outerVar = "I am in the outer scope.";

//     function innerFunction(){
//     let innerVar = "I am in the inner scope.";

//     console.log(innerVar);
//     console.log(outerVar);
//     console.log(globalvar);
// }
// innerFunction();
// }
// outerFunction();
//---------------------

//Why?

//It gives predictability, avoids variable collisions, and enables closures for private or modular code use cases.

//Examples (show benefits):

// Example 1: predictability—no surprise changes

// let a = 1;
// function f() {
//   let a = 2;
//   console.log(a);    // always 2—because it's defined inside f
// }
// f();
// console.log(a);   // still 1

//----------------------------------

// Example 2: avoids collisions by shadowing

// function greet() {
//   let msg = "hi";
//   function shout() {
//     let msg = msg ?? "empty";  // outer msg not visible here
//     console.log(msg);   // "empty"
//   }
//   shout();
// }

//-----------------

// // Example 3: closures preserve private state

// function makeAdder(x) {
//   return function(y) {
//     return x + y;
//   };
// }
// const add5 = makeAdder(5);
// console.log(add5(3)); // 8 — inner function remembers x

//----------------------------------

// 3. How we use Lexical Scope?

// Simply by nesting functions or blocks—inner code naturally captures identifiers from its outer, statically verified (lexical) environment

// Examples (show mechanics of how it's used):

// Example 1: nesting gives access to outer variable

// function counter() {
//   let count = 0;
//   return function() {
//     count++;
//     console.log(count);
//   };
// }
// const inc = counter();
// inc(); // 1
// inc(); // 2
//===============================================================================================================

//Hoisting :-
//----------

//What?

// Hoisting is very important for Interview.

// Hoisting is JavaScript’s behavior of moving declarations of variables, functions, and classes to the top of their scope at compile time (you can reference them before they appear in the code).
// (This doesn’t really move code — it’s how the engine parses declarations and makes names available early.)
//This means that you can use variables and functions before they are declared in your code.
//However, only the declarations are hoisted, not the initializations or function expressions.

//Why do we have/use Hoisting?

// Hoisting allows us to write code in any order (e.g. call functions or read variables before declaring them), making code more flexible and optimizing compilation by binding names up‑front.

//✏️ Syntax & Examples:

// Example 1: call a function before declaration

// hello();               // ✅ "Greetings"
// function hello() {
//   console.log("Greetings");
//}

// Example 2: using var before assignment (sometimes by mistake)
// some older modules used this pattern

// console.log(counter);  // ✅ undefined
// var counter = 1;

// // Example 3: optimizing name binding
// function outer() {
//   inner();
//   function inner() {
//     console.log("Inner works");
//   }
// }
// // The engine already knows `inner` exists when parsing `outer()`.
// outer();

//-------------------

//  How does Hoisting work/affect code usage?

// By declaring variables anywhere in a scope with var, let, const or function, JavaScript automatically hoists their declarations (and with functions, their definitions), so you can structure code in any order within the same scope.

//Variable declarations with let and const : However, Variable declared with let and const are hoisted but remain in the "Temporial Dead Zone"(TDZ) until their declaration is encountered.
//----------------------------------------

// Variables declared with let and const cannot be used before their declaration.

// Example 2: let/const hoisted but in temporal dead zone until init:

//Hoisting with let

// console.log(y);
// let y = 10;  //Uncaught ReferenceError: Cannot access 'y' before initialization

//----------------------------------------

// function demoLet() {
//   try {
//     console.log(y);   // ❌ ReferenceError
//   } catch (e) {
//     console.log("TDZ: " + e.message);
//   }
//   let y = "bar";
// }
// demoLet();

//OUTPUT IS :  TDZ: Cannot access 'y' before initialization

//--------------------

//let sureshAge, nareeshAge, hareeshAge;
// console.log("sureshu");
// console.log("hareeshu");
// console.log("Before declaration", sureshAge);     //script.js:653 Uncaught ReferenceError: Cannot access 'sureshAge' before initialization.  at script.js:653:35
// console.log("nareeshu");

// let sureshAge;
// console.log("After declaration", sureshAge);
// sureshAge=22;
// console.log("Before initialization", sureshAge);

//-------------------------------

//Variable declaration with var : Variables declared with var  are hoisted to the top of their scope and initiliazed with undefined.
//------------------------------
// Variables declared with var can be used before their declaration.

// console.log(x);
// var x = 5;
// console.log(x);

//------------------------

// Example 1: var declaration is hoisted and initialized as undefined:
// function demoVar() {
//   console.log(x);     // ✅ undefined
//   var x = "foo";
//   console.log(x);     // ✅ "foo"
// }
// demoVar();

//-------------------------

// var sureshAge, nareeshAge, hareeshAge;

// console.log("sureshu");
// console.log("hareeshu");
// console.log("Before declaration", sureshAge);
// console.log("nareeshu");

// var sureshAge;
// console.log("After declaration", sureshAge);
// sureshAge=22;
// console.log("Before initialization", sureshAge);

//------------------------------------------------------

//Function Declarations :Entire function f=declarations are hoisted, so they can be called before their defination.
//----------------------

// Functions declration can be used before their declaration.

//  add();
// var add = function() {
//     console.log("Addition!");
// }

// In this example, The var declaration is hoisted, but the assignment remain in place.At the time add() called undefined, causing a type error.

//------------------------

// var add = function() {
//     console.log("Addition!");
// }
// add();

//-----------------------

// function test(){
//     console.log(a);  //undefined
//     var a = 20;
//     console.log(a);  //20
// }
// test()

//---------------------------

// console.log(myFunc);
// console.log(myVar);

// function myFunc() {
//     console.log("This is a functional");

// }
// var myVar = 10;

//-------------------------

// greet();

// function greet() {
//     console.log("Hello, World");

// }

//------------------

// Example 3: function expression not hoisted (only name declared with var):

// try {
//   shout();            // ✅ works: "Yo!"
//   whisper();         // ❌ TypeError: whisper is not a function
// } catch(e) {
//   console.log(e.toString());
// }

// function shout() {
//   console.log("Yo!");
// }
// var whisper = function() {
//   console.log("psst");
// };

//-----------------------------

// let sureshAge, nareeshAge, hareeshAge;

// sureshAge=Number(prompt("what is your Age?"));
// console.log(`suresh age is : ${sureshAge}`);
// thankyouMessage();

// nareeshAge=Number(prompt("what is your Age?"));
// console.log(`nareesh age is : ${nareeshAge}`);
// thankyouMessage();

// hareeshAge=Number(prompt("what is your Age?"));
// console.log(`hareesh age is : ${hareeshAge}`);
// thankyouMessage();

// function thankyouMessage(){
//     console.log("Thankyou for answering");
//     console.log("Please subscribe to our sureshtech's channel");
//     console.log("Love from Srikakulam");
// }
