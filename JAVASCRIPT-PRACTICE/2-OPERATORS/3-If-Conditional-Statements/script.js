//If-Conditional-Statements :
//---------------------------

// if statement evaluates a condition in the parentheiss and if the result is true, executes a block of code.


//SYNTAX for if Condition :
//------------------------

// let Variable=prompt("How r you?");


// if (Variable=="fine"){
//     console.log("Great");
// }else if(Variable=="not good"){
//     console.log("Ayyo");

// }else{
//     console.log("Hey mister Iam talking to you...");
// }

//Syntax for Ternary Operator :
//-----------------------------

// let Variable=prompt("How r you?");

// Variable=="fine"? console.log("Great"):
// Variable=="not Good"? console.log("Ayyo"):
// console.log("Hey mister Iam talking to you...");

//-------------------------------------------------------------------------------------------

// let result = prompt("how is the book?");
// console.log(result);
// console.log(result.toLowerCase());

// if(result.toLowerCase() == "yes"){
//     console.log("buy the Book");

// }else
// {
//     console.log("Don't buy the book");
// }

//-----------------------------------------------

// let score = Number(prompt("how many did u scored?"));
// console.log(score);

//By using If Statements :
//------------------------

// if (score === 25 ) {
//     console.log("Excellent");
//     console.log("keep it Up");
// } else if (score >= 20){
//     console.log("Good");
// }else{
//     console.log("Average");
// }

//By using Ternary Operator :
//-----------------------------
// we can even have multiple statements enclosed in parenthesis separated by comma.

let score = Number(prompt("how many did u scored?"));
console.log(score);


score === 25? 
(console.log("Excellent"),console.log("keep it Up")): 
score >= 20? console.log("Good"): 
console.log("Average");
