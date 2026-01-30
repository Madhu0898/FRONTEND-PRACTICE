// OBJECTS-PART2 :

// What we will see and practice in this part.

// Difference between function and method.

// shorthand properties.

//-------------------------------------------------

// Function:
// ---------

// It can exist independently and does not have to be assosiated with an object.
// Functions can be called directly by name.

// let fullName = "suresh Yadam";
// console.log("How r u?");
// function wish() {
//     console.log("Happy Birthday");
//     console.log("How is ur studies");
// }
// wish();

//----------------------------------------------------

//alert() :
//---------

//alert is a function but we can writ in object also.

// alert("welcome to objects part 2");
//console.log(alert);     //   ƒ alert() { [native code] }

//window.alert("welcome to objects part 2");
//console.log(window.alert);        //  ƒ alert() { [native code] }

//------------------------------------------------------------

//Method :
//--------

// Method is a function, that is a property of an objrct.
// Methods are called through the object they belong to.

// let student = {
//     name : "suresh",
//     phone : 83899980,
//     address : "Palasa, Srikakulam",
//     wish : function(){
//         console.log("Happy Birthday");
//         console.log("How is ur studies");
//     },

// };
// console.log(student.address);
// student.wish();

//---------------------------------------------------------

// let fullName = "suresh Yadam";
// console.log("How r u?");              // OP : How r u?
// function wish() {

// console.log(this);              // When we are accessing console.log(this);  in function we are getting window global object //  OP : Window {window: Window, self: Window, document: document, name: '', location: Location, …}

//     console.log("Happy Birthday");    //   OP :  Happy Birthday
//     console.log("How is ur studies");    //   OP :  How is ur studies

// }
// wish();

// let student = {
//     name : fullName,
//     phone : 83899980,
//     adreess : "Palasa, Srikakulam",

//     wish : function(){
//         console.log(this);       // When we are access console.log(this);  in method we are getting information of particular object, where the method will be. //   OP :  {name: 'suresh Yadam', phone: 83899980, adreess: 'Palasa, Srikakulam', wish: ƒ}
//         console.log(student);
//         console.log(`Happy Birthday ${this.name}`);    //OP : Happy Birthday suresh Yadam
//         console.log("How is ur studies?");         //OP :   How is ur studies?
//     },

// };

// console.log(student.phone);   // OP :   83899980
// student.wish();

// alert(JSON.stringify(student)); //we use JSON.stringify in-built object, to converting object into string.

//==============================================================================================================================================

////Shorthand Properties :
//------------------------

// const name ="Virat Kohli"
// const age = 36;

// const role ="Batter(C)";

// const player = {
//     name,
//     age,

//     role};
// console.log(player);

//-----------------------------------------------------------

//  Adding methods using shorthand
//--------------------------------

const name = "Virat Kohli";
const age = 36;

const role = "Batter(C)";

const player = {
  name,
  age,
  role,
  play() {
    console.log(`${this.name} is playing as a ${this.role}`);
  },
};

console.log(player);
