// OBJECT PART 6

// What we will se in this part.

//intro of array

//some practice tasks

//-----------------------------------------------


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
        this.totlaBooks=this.totalBooks++;  // NOTE : Adding totalBooks how many times we are calling, we called 3 times. so it is 3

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

