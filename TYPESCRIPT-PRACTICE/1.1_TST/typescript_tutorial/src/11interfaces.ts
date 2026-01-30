// ✅ interface in TypeScript

// An interface is used to define the shape of an object.
// It acts like a contract that a class or object must follow.

// interface Student {
//   name: string;
//   age: number;
//   height: string;
// }
// const student: Student = {
//   name: "Sharma",
//   age: 19,
//   height: "5.9ft",
// };
// console.log(`player name is ${student.name} and age is  ${student.age}`);

// const student1: Student = {
//   name: "Kohli",
//   age: 18,
//   height: "5.7ft",
// };
// console.log(`player name is ${student1.name} and age is  ${student1.age}`);

// interface Player extends Student {
//   playerId: "123ab";
// }

// const member: Player = {
//   name: "Dhoni",
//   age: 20,
//   height: "5.8ft",
//   playerId: "123ab",
// };
// console.log(
//   `player name is ${member.name} and age is ${member.age} his height is ${member.height} with Id  ${member.playerId}`
// );
//---------------------------------------------------
// 🔹 Basic Interface
// interface User {
//   id: number;
//   name: string;
//   isActive: boolean;
// }

// const user: User = {
//   id: 1,
//   name: "Madhu",
//   isActive: true
// };
//---------------------------------------------------

// 🔹 Optional Properties
// interface User {
//   id: number;
//   email?: string;
// }
//---------------------------------------------------

// 🔹 Readonly Properties
// interface User {
//   readonly id: number;
//   name: string;
// }
//---------------------------------------------------

// 🔹 Interface for Functions
// interface Add {
//   (a: number, b: number): number;
// }

// const add: Add = (a, b) => a + b;
//---------------------------------------------------

// 🔹 Interface vs Type (Interview Important)
// interface User {
//   name: string;
// }

// type UserType = {
//   name: string;
// };
//---------------------------------------------------

// Differences:
// Interface	              Type
// Can be extended	          Can be intersected
// Supports declaration       merging	No merging
// Preferred for objects	   Better for unions

//---------------------------------------------------

// 🔹 Extending Interfaces
// interface Person {
//   name: string;
// }

// interface Employee extends Person {
//   empId: number;
// }
//---------------------------------------------------

// 🔹 Interface with Arrays
// interface Users {
//   [index: number]: string;
// }
//---------------------------------------------------

// 🔹 Interface in React (Very Common)
// interface Props {
//   title: string;
//   onClick: () => void;
// }
// const Button: React.FC<Props> = ({ title, onClick }) => {
//   return <button onClick={onClick}>{title}</button>;
// };
//---------------------------------------------------

// 🧠 Interview One-Liners

// Interfaces define object shapes and contracts in TypeScript.

// They are ideal for object-oriented and React props typing.

// Interfaces support extension and declaration merging.
//---------------------------------------------------

// Type Aliases:
// Type aliases can define primitives, unions, and tuples.

// They are more flexible for complex types like unions.

type dataSampleType = string | number | boolean;

interface Product {
  name: dataSampleType;
  discription: dataSampleType;
  price: dataSampleType;
  discount: dataSampleType;
}

const sampleProduct: Product = {
  name: "redmi",
  discription: "Flakship Mobile",
  price: 90000,
  discount: true,
};
console.log(
  ` Mobile name is ${sampleProduct.name}, discription is  ${sampleProduct.discription}, price is ${sampleProduct.price} and we have discount " ${sampleProduct.discount}"`
);
