// OBJECTS PART3

// what we will see and practice in this part

// copy by value and copy by reference.

// This is the most important topic for interviews.



// Stack Memory:
//---------------

// Imagine a Locker System

// Primitive values (like numbers or strings) are like items stored directly in your pocket—each variable holds the actual item itself.

// Non-primitive values (objects, arrays, functions) are more like items stored in a locker. What your variable actually holds is the locker key (a reference) that points to the real thing inside the locker.

//When we are assigning variable in a variable, if the older variable consist primitive value directly coppy the value.
//When we are assigning variable in a variable, if the older variable consist non primitive value  coppy the refference.



//Primitives(Imutable/can be changed):
//-------------------------------------
// When you assign a primitive value to a variable, it stores the value itself.
// If you modify it, a new value is created, and the original value remains same.

// checking memory location with variables which contains primitive values:
//-------------------------------------------------------------------------

//Every Varabile has its own memory location.

// let name = "suresh";
// let phone = 8399980;
// let address = "Palasa, Srikakulam";

// console.log(phone);
// console.log(name);    // suresh
// console.log(phone);    // 8399980
// console.log(address);  // Palasa, Srikakulam

//-----------------------------------------------------------------

// Original Value Remain Same : When you assign a new value to a variable holding a primitive, the variable get a new memory location for the updated value.   

// phone = 8399981;
// console.log(phone);   // 8399981 

//-----------------------------------------------------------------------  

// Assignment to Another Variable: When you assign a old variable (which consist primitive value) to another variable, the new variable value is copied to the new variable. old variable have its own memory location, Each variable have its own memory location.

// let myaddress = address;
// console.log(myaddress);  // Palasa, Srikakulam
// myaddress = "palasa, Srikakulam, AP";
// console.log(myaddress);  // Palasa, Srikakulam

// let newphone = phone;
// console.log(newphone);  // 8399981
// newphone = 8399982;
// console.log(newphone);  // 8399982
// console.log(phone);  // 8399981

//-------------------------------------------------------------------



// Non Primitives(Mutable/can not be changed):
//--------------------------------------------

// When you assign a object to a variable, it stores a refference to the object.
// Modifying the object via one refference affects all refference to it.

// checking memory location with variable which contains non primitive values:
//----------------------------------------------------------------------------

// Technical Breakdown

// Heap memory: Used for storing non-primitive data like objects and arrays. This is where the actual object lives.


// Stack memory: Where variables live. Instead of storing the entire object, JavaScript stores the reference (the "key") to the object in the heap.


// So the variable holds a pointer to where the object actually exists. When you copy the variable, you're copying the pointer, not the object itself

// Summary in One Sentence
// A variable holding a non-primitive type doesn’t contain the data itself—it contains a reference (pointer) to the data in memory. Multiple variables can point to the same data, so changes via any of them reflect everywhere.


// let student = {
//     name : "suresh",
//     phone : 8399980,
//     address : 'Palasa, Srikakulam',
    
// }; 
// console.log(student);    // {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}

// let student1 = student
// console.log(student1);  //  {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}

// student1.name = "john jigiri";
// console.log(student1);  //  {name: 'john jigiri', phone: 8399980, address: 'Palasa, Srikakulam'}
// console.log(student);  // {name: 'john jigiri', phone: 8399980, address: 'Palasa, Srikakulam'}

// student.name = "Madhu";
// console.log(student);  // {name: 'Madhu', phone: 8399980, address: 
// console.log(student1);  // {name: 'john jigiri', phone: 8399980, address: 


//------------------------------------------------------------

let a = 10;
let b = 10;
console.log(a ===b);  // true

let obj1= {
    name : "John Jigiri",
};



let obj2= {
    name : "John Jigiri",
};

console.log(obj1 === obj2);  // false


let obj3 = obj1; 

console.log(obj3 === obj1); // true
