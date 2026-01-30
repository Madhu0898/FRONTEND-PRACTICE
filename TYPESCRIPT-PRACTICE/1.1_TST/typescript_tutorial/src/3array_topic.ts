// Arrays in TypeScript —

// 1.Shorthand Notation: Type[]

// In TypeScript, the shorthand (recommended) way to type arrays uses Type[].

// 🔹 Basic Shorthand Syntax
// let numbers: number[] = [1, 2, 3];
// let names: string[] = ["Madhu", "Rahul", "Anil"];
// let flags: boolean[] = [true, false, true];
//-------------------------------------------------------------
// 🔹 Array with Objects
// type User = {
//   id: number;
//   name: string;
// };

// let users: User[] = [
//   { id: 1, name: "Madhu" },
//   { id: 2, name: "Rahul" }
// ];
//-------------------------------------------------------------

// 🔹 Array with Union Types
// let values: (string | number)[] = [1, "two", 3];
//-------------------------------------------------------------

// 🔹 Readonly Array (Shorthand)
// let ids: readonly number[] = [1, 2, 3];
// // ids.push(4); ❌ Error
//-------------------------------------------------------------

// 🔹 Shorthand vs Generic (Interview Tip)
// let a: number[];        // ✅ shorthand (preferred)
// let b: Array<number>;  // ✅ generic (less common)

// 👉 Both are valid, but Type[] is cleaner and more readable.
//-------------------------------------------------------------

// ⭐ Interview One-Liner

// TypeScript uses the shorthand Type[] to define arrays, offering a concise and readable way to enforce uniform element types.

//-------------------------------------------------------------

//-------------------------------------------------------------
//-------------------------------------------------------------

// Arrays in React state

// Tuples vs Arrays

// Readonly vs Mutable arrays

// Below is a clear, interview-ready explanation of all three topics with TypeScript + React examples 👇

// 1️⃣ Arrays in React State (TypeScript)
// 🔹 Basic Array State
// const [items, setItems] = useState<string[]>([]);
//-------------------------
// 🔹 Array of Objects
// type User = {
//   id: number;
//   name: string;
// };

// const [users, setUsers] = useState<User[]>([]);
//----------------------------------------
// 🔹 Updating Arrays (Immutable way ✅)
// setUsers(prev => [...prev, { id: 3, name: "Madhu" }]);

// ❌ Wrong (mutates state):

// users.push(newUser);
// setUsers(users);
// ✔️ React requires immutability for proper re-rendering.
// ----------------------------------------

// 2️⃣ Tuples vs Arrays (TypeScript)
// 🔹 Arrays

// Same type elements

// Flexible length

// let scores: number[] = [10, 20, 30];
// scores.push(40); // ✅
//----------------------------------------------

// 🔹 Tuples

// Fixed length

// Fixed position types

// let user: [number, string] = [1, "Madhu"];

// ❌ Invalid:

// let user: [number, string] = ["Madhu", 1];
//---------------------------------------------------

// 🔹 Tuple in React (common example)
// const useAuth = (): [boolean, () => void] => {
//   return [true, () => {}];
// };

// 👉 useState itself returns a tuple.
//---------------------------------------------------

// 3️⃣ Readonly vs Mutable Arrays
// 🔹 Mutable Arrays (Default)
// let list: number[] = [1, 2, 3];
// list.push(4); // ✅
//---------------------------------------------------

// 🔹 Readonly Arrays

// Prevents modification.

// let list: readonly number[] = [1, 2, 3];
// // list.push(4); ❌ Error

// or

// let list: ReadonlyArray<number> = [1, 2, 3];
//-------------------------------------------------------------------

// 🔹 Readonly Arrays in React Props (Best Practice)
// type Props = {
//   items: readonly string[];
// };

// ✔️ Ensures child components don’t mutate props.
//------------------------------------------------------------

// 🧠 Interview Quick Summary
// Topic	                    Key Point
// React state arrays     =>	Always update immutably
// Arrays                 => 	Same type, flexible length
// Tuples                 =>   	Fixed length & order
// Readonly arrays	      =>         Prevent mutation

//---------------------------------------------

// ⭐ Interview One-Liners

// Arrays in React state must be updated immutably to trigger re-renders.

// Tuples enforce fixed length and type order, unlike arrays.

// Readonly arrays protect data from accidental mutation, especially in props.
//-------------------------------------------------------------

// 2. Generic Array Type in TypeScript: Array<Type>

// ✅ Generic Array Type in TypeScript: Array<Type>

// TypeScript provides a generic way to define arrays using Array<Type>.
// It is functionally equivalent to the shorthand Type[], but written using generics.

// 🔹 Basic Syntax
// let numbers: Array<number> = [1, 2, 3];
// let names: Array<string> = ["Madhu", "Rahul"];
//--------------------------------------------------------------

// 🔹 Array of Objects
// type User = {
//   id: number;
//   name: string;
// };
// let users: Array<User> = [
//   { id: 1, name: "Madhu" },
//   { id: 2, name: "Rahul" }
// ];
//---------------------------------------------

// 🔹 Generic Array with Union Types
// let values: Array<string | number> = [1, "two", 3];
//---------------------------------------------

// 🔹 Readonly Generic Array
// let ids: ReadonlyArray<number> = [1, 2, 3];
// // ids.push(4); ❌ Error
//---------------------------------------------

// 🔹 Array<Type> vs Type[]
// let a: number[];        // Shorthand (preferred)
// let b: Array<number>;  // Generic form
//---------------------------------------------

// ✔️ When to Use Array<Type>

// In generic functions

// When nesting types for clarity

// With utility types (ReadonlyArray<T>)

// Example:

// function logItems<T>(items: Array<T>): void {
//   items.forEach(item => console.log(item));
// }
//---------------------------------------------

// 🧠 Interview One-Liner

// Array<Type> is the generic form of array typing in TypeScript, useful in generic and utility-based scenarios, while Type[] is a concise shorthand.

//---------------------------------------------------------------------------------------------------
// best examples for shorthand and generic array types:

// shorthand notation:

// let fruits: string[] | number[] = ["apple", "banana", "mango"];

// fruits = [1, 2, 3, 4, 5];

//---------------------------------------------------------------------------

// // generic array type:

// let cities: Array<string | number> = ["New York", "London", 7, 9, 2, 4];

// cities[0] = 5678;

// let names: Array<any> = [
//   "Madhu",
//   "Rahul",
//   "Anil",
//   7,
//   9,
//   2,
//   4,
//   true,
//   false,
//   { country: "India" },
// ];
