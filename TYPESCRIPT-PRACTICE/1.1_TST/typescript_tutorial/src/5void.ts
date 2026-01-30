// ✅ void in TypeScript

// void is a type that represents no return value.
// It’s commonly used for functions that don’t return anything.

// 🔹 Basic Example

// function logMessage(message: string): void {
//   console.log(message);
// }

// ✔️ Function performs an action
// ✔️ Does not return a value

//---------------------------------------------------

// 🔹 void vs undefined

// function a(): void {}
// function b(): undefined {
//   return undefined;
// }

// void → return value is ignored

// undefined → must explicitly return undefined
//---------------------------------------------------

// 🔹 void in Arrow Functions

// const handleClick = (): void => {
//   alert("Clicked");
// };
//---------------------------------------------------

// 🔹 void in React (Very Common)

// const onSubmit = (e: React.FormEvent): void => {
//   e.preventDefault();
// };
//---------------------------------------------------

// 🔹 void with Callbacks

// function execute(fn: () => void) {
//   fn();
// }

// Used when callback should not return anything.
//---------------------------------------------------

// 🔹 void in Interfaces / Types

// interface Logger {
//   log(message: string): void;
// }
//---------------------------------------------------

// 🔹 void vs never (Important Interview Point)

// function throwError(): never {
//   throw new Error("Error");
// }

// Type	         =>          Meaning
// void	         =>         No return value
// never	     =>         Function never finishes
//---------------------------------------------------

// 🧠 Interview One-Liners

// void is used when a function performs an action but returns no value.

// In React, event handlers typically return void.
