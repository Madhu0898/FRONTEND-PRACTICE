// let apple = {
//   color: "red",
//   price: 25,
//   discount: true,
// };
// apple.color = "green";
// apple.price = 27;
// apple.discount = false;
// console.log(apple.color);
// console.log(apple.price);
// console.log(apple.discount);
//-----------------------------------------
// type typefruit = { color: string | Boolean; price: number; discount: boolean };

// let banana: typefruit = {
//   color: "lite-yellow",
//   price: 25,
//   discount: true,
// };
// banana.color = "lite-green";
// banana.price = 27;
// banana.discount = false;
// console.log(banana.color);
// console.log(banana.price);
// console.log(banana.discount);
//-------------------------------------------
// let mango: typefruit = {
//   color: "red",
//   price: 25,
//   discount: true,
// };
// mango.color = "green";
// mango.price = 27;
// mango.discount = false;
// console.log(mango.color);
// console.log(mango.price);
// console.log(mango.discount);
//-----------------------------------------------

// Inference & Annotations in Object Types (TypeScript)

// 🔹 Type Inference

// TypeScript can automatically infer the shape and types of an object based on its values—no explicit type needed.

// const user = {
//   id: 1,
//   name: "Madhu",
//   isActive: true
// };

// // Inferred type:
// // { id: number; name: string; isActive: boolean }

// ✔️ Cleaner code
// ✔️ Safer defaults
// ❌ Can be too strict if you plan to mutate later

// //------------------------------------------------------------

// 🔹 Type Annotations

// Type annotations explicitly define the object’s structure. Use them when you want clarity, reusability, or flexibility.

// type User = {
//   id: number;
//   name: string;
//   isActive: boolean;
// };

// const user: User = {
//   id: 1,
//   name: "Madhu",
//   isActive: true
// };

// ✔️ Clear contract
// ✔️ Better for APIs, props, shared models
// ✔️ Allows safe refactoring
//-------------------------------------------------------
// 🔹 When to Use Which?

// Use inference for local constants and simple objects.

// Use annotations for function params, React props/state, API models, and reusable types.

// ⚠️ Common Pitfall
// const config = { mode: "dark" };
// // mode inferred as "dark" (literal), not string

// Fix with annotation:

// const config: { mode: string } = { mode: "dark" };
//-------------------------------------------------------
// ⭐ Interview One-Liner:

// Type inference lets TypeScript deduce object types automatically, while annotations explicitly define object shapes for clarity and reuse—both improve type safety when used appropriately.
