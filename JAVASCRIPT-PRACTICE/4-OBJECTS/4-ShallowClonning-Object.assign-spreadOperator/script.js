// OBJECTS PART 4

// What we will see in this part

// 1.Shallow cloning
// Object.assign()
// spread operator{...}

// 1.Shallow cloning :
//---------------------

// What is shallow cloning?
// A shallow clone creates a new object by copying only the top-level properties, but nested objects or arrays are still linked to the original. 

//Shallow copy only duplicates the first level properties of object.

// Why use shallow cloning?
// We use shallow cloning when we need a quick, lightweight copy of an object or array and don’t intend to modify nested data independently. 

// How to shallow clone?
// You can shallow clone objects using the spread operator ({ ...obj }) or Object.assign({}, obj)


// 1. object.assign()

// 2. Spread operator


// Difference between Object.assign() and spread operator in simple table :

// |--------------------------------------------------------------------------------------------------------|
// | Feature                     | Spreat Operator               | Object.assign()                          |
// |--------------------------------------------------------------------------------------------------------|
// | Syntax                      | Short                         | Long                                     |
// |--------------------------------------------------------------------------------------------------------|
// | Use for copying             | {...source}                   | Object.assign({},source                  |
// |--------------------------------------------------------------------------------------------------------|
// |Use for merginfing           | {...object1, ...object2}      |Object.assign({},object1,object2)         |
// |--------------------------------------------------------------------------------------------------------|
// | Mutates target?             | No                            |  yes, if the first argument is not empty |
// | (Change Target object)      |                               |                                          |
// |--------------------------------------------------------------------------------------------------------|


//---------------------------------------------------------------

// object.assign() :
//----------------

// By using object.assign() operator we can copy the object and also we can merge multiple objects.

// By using object.assign(), we can copy one object properties into another object properties .

//  By using object.assign(), we can merge multiple source objects properties into target object.

// By using object.assign(), but we cannot modify the target object.

// if we have same key names in both objects, we get latest key value only.

//----------------------------------------

//syntax :
//--------

// vairable variablename = Object.assign({target object},source objects);

//--------------------------------

// let student = {
//     name : "suresh",
//     phone : 8399980,
//     address : 'Palasa, Srikakulam',
    
// }; 
// console.log(student);    // {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}

// let student1 = Object.assign({}, student);  
// console.log(student1);  //  {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}

// student1.name = "john jigiri";
// console.log(student1);  //  {name: 'john jigiri', phone: 8399980, address: 'Palasa, Srikakulam'}
// console.log(student);  // {name: 'ureshi', phone: 8399980, address: 'Palasa, Srikakulam'}

// console.log(student1.name);  // john jigiri
// console.log(student.name);  // suresh

//-----------------------------------------------------------

// copy of an object
// Copying source object to target object.
//Synatx :
// vairable variablename = Object.assign({target object},source object);

// vairable variablename = Object.assign({target object},sourceObject1,sourceObject2); // merging Objects
// Object.assign(target object,{a:b},{c:d});  // Modifying target Object/ adding new keys in target objects. 

//We can give multiple sources also we get the result is combination of two source objects as one object.


// In below eg, obj1 and obj2 both the objects consist same keys, In this situation latest object key overrides the previous object key.(obj2.b overrides the obj1.b)

// const obj1 = {
//     a : 1,
//     b : 2,
// };
// const copy = Object.assign({}, obj1);    
// console.log(copy);  // {a: 1, b: 2}

// const obj2 = {
//     b : 3,
//     c : 4,
// };

// const obj3 = Object.assign({}, obj1,obj2);   //merging Objects
// console.log(obj3);  // {a: 1, b: 3, c: 4}

// const target = {a : 1};
// console.log(target);  // {a: 1}
// Object.assign(target, {b:2}, {c:3});    // Modifying target Object.
// console.log(target);  // {a: 1, b: 2, c: 3}

//----------------------------------------------------------------------------

// Spread operator :
//------------------

// By using object.assign() operator we can copy the object and also we can merge multiple objects.

// By using spread operator, we can copy one object properties into another object properties .

//  By using spread operator, we can merge multiple source objects properties into target object.

// By using spread operator, but we cannot modify the target object.

// if we have same key names in both objects, we get latest key value only.

// In below eg, obj1 and obj2 both the objects consist same keys, In this situation latest object key overrides the previous object key.(obj2.b overrides the obj1.b)

// let student = {
//     name : "suresh",
//     phone : 8399980,
//     address : 'Palasa, Srikakulam',
    
// }; 
// console.log(student);    // {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}

// let student1 = {...student};  
// console.log(student1);  //  {name: 'suresh', phone: 8399980, address: 'Palasa, Srikakulam'}

// student1.name = "john jigiri";
// console.log(student1);  //  {name: 'john jigiri', phone: 8399980, address: 'Palasa, Srikakulam'}
// console.log(student);  // {name: 'ureshi', phone: 8399980, address: 'Palasa, Srikakulam'}

// console.log(student1.name);  // john jigiri
// console.log(student.name);  // suresh

//----------------------------------------------------

// In below eg, obj1 and obj2 both the objects consist same keys, In this situation latest object key overrides the previous object key.(obj2.b overrides the obj1.b)


//  const obj1 = {
//     a : 1,
//     b : 2,
// };
// const copy = {...obj1 }   //// copy of an object
// console.log(copy);  // {a: 1, b: 2} //we can copy one object properties into another object properties.

// const obj2 = {
//     b : 3,
//     c : 4,
// };

// const obj3 = {...obj1, ...obj2} // merging objects
// console.log(obj3);  // {a: 1, b: 3, c: 4}  // we can merge multiple source objects properties into target object.

// const target = {a : 1};
// console.log(target);  // {a: 1}

// console.log(target);  // {a: 1, b: 2, c: 3} //but we cannot modify the target object in this spread operator.