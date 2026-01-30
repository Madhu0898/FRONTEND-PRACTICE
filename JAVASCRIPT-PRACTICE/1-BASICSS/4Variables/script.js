// VARIABLES:
// ---------

//The name must contain only letters, digits,or the symboles$ and underscore_.
//They cannot include spaces or special characters.
//First character must not be a digit.
//The name cannot be a JavaScript keyword/reserved word.

// 1. var:
//--------

// Variables declared with var can be re-assigned and re-declred within the same scope.

//It is recommended to avoid using var in modern JS.

//Reason to avoid in modern JS is Using var  Variable we can print the output before giving a value to variable.

//var is a Function scoped that means we can access any var variables from outside which are inside a Function or Block .

// console.log("before initialization", age);
// var age =15;

//-----------------------------------------------------------------------------------------

// 2. let:
//-------

// Variables declared with let can be re-assigned and but cannot be re-declred within the same scope.

//It is peffered for variables that may need to change value.

//let is a Block scoped that means we couldnot access any let variables from outside which are inside a Function or Block .

// let ramuAmount = 2000;

// ramuAmount = ++ramuAmount:

// let somuAmount = 3000;

// let totalAmount = ramuAmount + somuAmount;

// console.log(`Ramu's Amount =`, ramuAmount);

// console.log(`Somu's Amount =`, somuAmount);

// console.log(`Total Amount = ${ramuAmount + somuAmount}`);

// console.log(`Total Amount =`, totalAmount);

//----------------------------------------------------------------------------------------

// 3. const:
//----------

// Variables declared with const cannot be re-assigned and but cannot be re-declred.

// we cannot change the values in const variable, To avoid mistakes

//const is a Block scoped that means we couldnot access any onst variables from outside which are inside a Function or Block .


// const a =123;
// console.log(a);

//---------------------------------------------------------------------------------------

//diff b/w var and let

//In var we can re assign and re declare with in the scope and In let we can re assign but we cannot re declare in the scope.

// In let we can change the values.