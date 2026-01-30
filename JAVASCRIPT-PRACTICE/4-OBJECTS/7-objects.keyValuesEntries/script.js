// OBJECTS PART 6
//----------------

// WHAT WE WILL SEE IN THIS PART

// Object.keys()
// Object.values()
// Object.entries()


// Object.keys() :
//-----------------
// Object.keys()  returns the array of keys, When the key property flag enumerable is true.

// const user = {
//     name : "John",
//     age : 25,
//     country : "India",

// };

// const keys = Object.keys(user)  // NOTE : coping keys from user Object
// console.log(keys);  // OP : (3) ['name', 'age', 'country']

//-------------------------------------------------------------------------------------

// Object.values() :
//-----------------
// Object.values()  returns the array of corresponding values, When the key property flag enumerable is true.

// const user = {
//     name : "John",
//     age : 25,
//     country : "India",

// };
// const values = Object.values(user);  // NOTE : Taking keys from user Object
// console.log(values);  // OP : (3) ['John', 25, 'India']


//-------------------------------------------------------------------------------------------------

// Object.entries() :
//-----------------
// Object.entries()  returns the array of keys, When the key property flag enumerable is true.
// const user = {
//     name : "John",
//     age : 25,
//     country : "India",

// };

// const entries = Object.entries(user);  // NOTE : Taking keys from user Object

// console.log(entries); 

// OP : 
// (3) [Array(2), Array(2), Array(2)]
// 0:  ['name', 'John']
// 1:  ['age', 25]
// 2: ['country', 'India']
// length : 3 

//-------------------------------------------------------------