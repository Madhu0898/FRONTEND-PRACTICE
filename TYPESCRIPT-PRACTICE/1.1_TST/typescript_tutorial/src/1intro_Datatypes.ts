// Datatypes in TypeScript = String, Number, Boolean, Array, Tuple, Any.

// Special Datatypes in TypeScript = Void, Null, Undefined, Never.

// 🔹 Implicit & Explicit  Datatypes in TypeScript:

// ✅ Implicit Datatypes (Type Inference)

// TypeScript automatically infers the datatype based on the assigned value.

// let count = 10;        // inferred as number
// let name = "Madhu";   // inferred as string
// let isActive = true;  // inferred as boolean

// ✔️ Less code
// ✔️ Clean & readable
// ❌ Type becomes fixed after initialization

//------------------------------------------------------------------

// ✅ Explicit Datatypes (Type Annotations)

// You manually specify the datatype to enforce structure and clarity.

// let count: number = 10;
// let name: string = "Madhu";
// let isActive: boolean = true;

// ✔️ Clear intent
// ✔️ Better for functions, APIs, reusable code
// ✔️ Prevents accidental type changes

// 🔹 Explicit vs Implicit (Example)
// // Implicit
// let value = 100;
// // value = "100"; ❌ Error

// // Explicit
// let value2: number;
// value2 = 100;

//------------------------------------------------------------------

// 🧠 When to Use Which?

// Implicit → Local variables, constants

// Explicit → Function parameters, return types, object shapes, React props/state

// ⭐ Interview One-Liner

// Implicit typing relies on TypeScript’s type inference, while explicit typing uses annotations to clearly define data types and improve maintainability.

// -------------------------------------------------------------

// Any Datatype in TypeScript:

// let Name: any;
// Name = "kohli";
// Name = 3;
// Name = true;
// console.log(Name);
// -------------------------------------------------------------

// Union Datatype in TypeScript:

// let userId: string | number | boolean;
// userId = "kohli";
// userId = 3;
// userId = true;
// console.log(userId);
// -------------------------------------------------------------
