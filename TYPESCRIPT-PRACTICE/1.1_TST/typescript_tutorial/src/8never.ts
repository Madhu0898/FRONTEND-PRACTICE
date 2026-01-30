// ✅ never Datatype in TypeScript

// never represents a value that never occurs.
// It’s used for functions that never return or code paths that are impossible.

// 🔹 Basic Example (Function Never Returns)
// function throwError(message: string): never {
//   throw new Error(message);
// }

// ✔️ Function always throws
// ✔️ Execution never reaches the end
//-------------------------------------------------------------
// 🔹 Infinite Loop

// function infiniteLoop(): never {
//   while (true) {}
// }
//-------------------------------------------------------------

// 🔹 never in Exhaustive Checks (VERY IMPORTANT)

// Used in switch statements to ensure all cases are handled.

// type Shape = "circle" | "square";

// function getArea(shape: Shape): number {
//   switch (shape) {
//     case "circle":
//       return 10;
//     case "square":
//       return 20;
//     default:
//       const _exhaustiveCheck: never = shape;
//       return _exhaustiveCheck;
//   }
// }

// 👉 If a new shape is added, TypeScript will throw an error until handled.
//-------------------------------------------------------------

// 🔹 never     vs       void
// Type	                  Meaning
// void	                  No return value
// never	              Function never completes
//-------------------------------------------------------------

// 🔹 never in Union Types

// type Result = string | never; // effectively string

// Used internally by TS to narrow types.
//-------------------------------------------------------------

// 🔹 never in Error Handling

// function fail(): never {
//   throw new Error("Failure");
// }
//-------------------------------------------------------------

// 🧠 Interview One-Liners

// never represents unreachable code or values that never occur.

// Used for exhaustive checks and functions that never return.
