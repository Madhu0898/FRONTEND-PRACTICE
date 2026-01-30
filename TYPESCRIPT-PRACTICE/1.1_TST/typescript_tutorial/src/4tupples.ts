// ✅ Tuple in TypeScript

// A tuple in TypeScript is a typed array with a fixed number of elements where each position has a specific type.

// 🔹 Basic Tuple Syntax
// let user: [number, string] = [1, "Madhu"];

// ✔️ Order matters
// ✔️ Length is fixed
// ❌ Wrong types or order → compile-time error
//---------------------------------------------------

// 🔹 Tuple vs Array
// let arr: string[] = ["Madhu", "Rahul"];      // Same type, any length
// let tuple: [number, string] = [1, "Madhu"]; // Fixed length & types
//---------------------------------------------------

// 🔹 Tuple with Optional Elements
// let person: [string, number, boolean?] = ["Madhu", 24];
//---------------------------------------------------

// 🔹 Tuple with Rest Elements
// let rgb: [number, number, number, ...number[]] = [255, 0, 0];
//---------------------------------------------------

// 🔹 Named Tuples (Readability)
// type User = [id: number, name: string, isActive: boolean];
//---------------------------------------------------

// 🔹 Tuple in React (Very Common)
// const [count, setCount]: [number, React.Dispatch<React.SetStateAction<number>>] =
//   useState(0);

// 👉 useState returns a tuple.
//---------------------------------------------------

// 🔹 Readonly Tuple
// const point: readonly [number, number] = [10, 20];
// // point[0] = 30; ❌ Error
//---------------------------------------------------

// 🧠 Interview One-Liners

// Tuples allow fixed-length, ordered types unlike arrays.

// React hooks like useState return tuples.

// Readonly tuples prevent mutation.
