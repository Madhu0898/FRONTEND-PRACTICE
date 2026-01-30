// ✅ Functions in TypeScript

// TypeScript adds types to JavaScript functions, making them safer and more predictable.

// function apple(): string {
//   return "this is a string";
// }
// let a = 9;
// let b = "Madhu";

// function user(): number {
//   return a;
// }
//---------------------------------------------------
// function Expression

// const addingNumbers = function (c: number, d: number) {
//   return c + d;
// };
// console.log(addingNumbers(3, 8));
//--------------------------------------------------------------

// optional parameters in functions

// const product = (title: string, price: number, discount?: boolean) => {
//   return `Here is our product details Name-${title} and Rate-${price}`;
// };
// console.log(product("redmi", 10700, false));
//--------------------------------------------------------------

// 1️⃣ Function with Type Annotations
// function add(a: number, b: number): number {
//   return a + b;
// }

// Parameters have types

// Return type is explicit
//--------------------------------------------------------------

// 2️⃣ Arrow Functions
// const multiply = (a: number, b: number): number => {
//   return a * b;
// };
//--------------------------------------------------------------

// 3️⃣ Implicit Return Type

// TypeScript can infer the return type.

// function greet(name: string) {
//   return `Hello ${name}`;
// }
// // return type inferred as string
//--------------------------------------------------------------

// 4️⃣ Optional Parameters

// function greet(name: string, age?: number): void {
//   console.log(name, age);
// }

// 5️⃣ Default Parameters

// function greet(name: string = "Guest"): string {
//   return `Hello ${name}`;
// }
//--------------------------------------------------------------

// 6️⃣ Function with void

// function logMessage(msg: string): void {
//   console.log(msg);
// }
//--------------------------------------------------------------

// 7️⃣ Function Types (Type Aliases)

// type MathFn = (a: number, b: number) => number;

// const subtract: MathFn = (a, b) => a - b;
//--------------------------------------------------------------

// 8️⃣ Union Types in Functions

// function printId(id: number | string): void {
//   console.log(id);
// }
//--------------------------------------------------------------

// 9️⃣ Rest Parameters

// function sum(...nums: number[]): number {
//   return nums.reduce((a, b) => a + b, 0);
// }
//--------------------------------------------------------------

// 🔟 Function Overloading

// function getValue(x: string): string;
// function getValue(x: number): number;
// function getValue(x: any) {
//   return x;
// }
//--------------------------------------------------------------

// 🔹 Functions in React (Common)

// const handleClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
//   e.preventDefault();
// };
//--------------------------------------------------------------

// 🧠 Interview One-Liners

// TypeScript functions use type annotations for parameters and return values.

// Optional and default parameters improve flexibility.

// Function overloading enables multiple call signatures.
