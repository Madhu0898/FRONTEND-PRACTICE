export function x() {
  console.log("inside x");
}

export function y() {
  console.log("inside y");
}
function z() {
  console.log("inside z");
}

export default z;

// WHAT are JavaScript Modules?
// JavaScript Modules are a way to split your code into separate files, where each file can export specific functions, variables, or classes, and import them in other files.

// WHY use JavaScript Modules?
// 1. Code Organization
// Break large applications into manageable pieces

// Each module has a single responsibility

// 2. Reusability
// Write once, use anywhere

// Share code between different parts of your app

// 3. Maintainability
// Easier to debug and test individual pieces

// Changes in one module don't break others

// 4. Dependency Management
// Clear imports show what each file needs

// No global namespace pollution

// HOW to use JavaScript Modules?
// By /Exporting and Importing

/**

Named export => we can have any number of named exports from a module. 
                Named export can be written before the function .
                Importing a named file in another file like import {function name} from path-of-the-file.
                Export file is Parent File Import is Child File.

Default export => we can have only one default export from a module.
                Default export can be written below the function in a new line like export default function name.
                Importing a default file in another file like import function name from path-of-the-file.
                Export file is Parent File Import is Child File.
                
 */
