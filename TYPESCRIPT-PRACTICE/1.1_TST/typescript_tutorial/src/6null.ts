// ✅ null Datatype in TypeScript

// null represents an intentional absence of a value.

// 🔹 Basic Usage

let value: null = null;

console.log(value);

// This variable can only ever be null.

//-------------------------------------------------------------

// 🔹 null with Other Types (Union Types – Most Common)

// let userName: string | null = null;

// userName = "Madhu"; // ✅
// userName = null;    // ✅

// 👉 This is how null is used in real projects.

//-------------------------------------------------------------

// 🔹 null in Objects

// type User = {
//   id: number;
//   email: string | null;
// };

// const user: User = {
//   id: 1,
//   email: null
// };
//-------------------------------------------------------------

// 🔹 null and strictNullChecks (IMPORTANT)

// When strictNullChecks is ON (default in modern TS):

// let name: string = null; // ❌ Error

// You must explicitly allow null:

// let name: string | null = null; // ✅
//-------------------------------------------------------------

// 🔹 Handling null Safely
// Optional Chaining
// user?.email

// Nullish Coalescing
// const email = user.email ?? "N/A";
//-------------------------------------------------------------

// 🔹 null vs undefined
// null                             	undefined
// Intentional empty                 	Not assigned
// Set by developer                 	Set by JS
// Explicit                            	Implicit
//-------------------------------------------------------------

// 🔹 null in React State
// const [user, setUser] = useState<User | null>(null);

// Common when data loads asynchronously.
//-------------------------------------------------------------

// 🧠 Interview One-Liners

// null represents an intentional absence of a value in TypeScript.

// With strictNullChecks, null must be explicitly included in union types.
