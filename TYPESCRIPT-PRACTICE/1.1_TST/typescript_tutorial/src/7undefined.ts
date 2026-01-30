// ✅ undefined in TypeScript

// undefined means a variable has been declared but not assigned a value.

// 🔹 Basic Usage

// let value: undefined = undefined;

// This variable can only be undefined.
//--------------------------------------------------------------
// 🔹 undefined with Other Types (Union Types – Most Common)
// let userName: string | undefined;

// userName = "Madhu";   // ✅
// userName = undefined; // ✅
//--------------------------------------------------------------

// 🔹 undefined      vs        null
// undefined	                null
// Not assigned                 yet	Intentionally empty
// Default JS value	            Assigned by developer
// Implicit	                    Explicit
//--------------------------------------------------------------

// 🔹 undefined and strictNullChecks

// With strictNullChecks enabled (default):

// let name: string = undefined; // ❌ Error

// Correct way:

// let name: string | undefined; // ✅
//--------------------------------------------------------------

// 🔹 Optional Properties (?)
// type User = {
//   id: number;
//   email?: string; // string | undefined
// };
//--------------------------------------------------------------

// 🔹 Optional Parameters
// function greet(name?: string) {
//   console.log(name);
// }
//--------------------------------------------------------------

// 🔹 Handling undefined Safely
// Optional Chaining
// user?.email

// Nullish Coalescing
// const email = user.email ?? "N/A";
//--------------------------------------------------------------

// 🔹 undefined in React State
// const [data, setData] = useState<Data | undefined>(undefined);

// Used when data is not yet loaded.
//--------------------------------------------------------------

// 🧠 Interview One-Liners

// undefined indicates a variable exists but has no assigned value.

// Optional properties and parameters are implicitly undefined.
