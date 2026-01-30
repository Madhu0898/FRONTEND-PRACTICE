"use strict";

// What we will see and practice in this part

//DOM
//DOM MANIPULATION

//DOM :
//-----

// What is DOM?

// DOM = Document Object Model

// It’s like a blueprint of your webpage that JavaScript can understand.

// When a webpage loads, the browser converts the HTML code into a DOM tree structure.

// Each element (<h1>, <p>, <div>, <button>, etc.) becomes a node/object in that tree.

// 👉 Think of DOM as a bridge between your HTML (structure) and JavaScript (logic).

// Example DOM Tree:

// If your HTML is:

// <html>
//   <body>
//     <h1>Hello</h1>
//     <p>Welcome to DOM</p>
//   </body>
// </html>

// The DOM looks like a tree:

// Document
//  └── html
//       └── body
//            ├── h1 ("Hello")
//            └── p ("Welcome to DOM")

//==============================================================================================================

//DOM MANIPULATION :
//--------------------

// 🛠️ What is DOM Manipulation?

// DOM Manipulation = Changing the content, style, or structure of a webpage using JavaScript.

// With DOM manipulation, you can add, remove, or update elements on the page without reloading.

// 👉 It’s how we make webpages interactive.

// In DOM Manipulation we have Methods and Properties
// They are

// Methods :
//-----------

// 1. getElementBYId()  →  finds element by id
// 2. getElementsBYClassName()  →  finds element by Classname
// 3. getElementsBYTagName()  →  finds element by TagName
// 4. querrySelector() → finds first element by CSS selector
// 5. querySelectorAll()  → finds all element by CSS selector
// 6. setAttribute()  →  Set / Add / Update attribute
// 7. removeAttribute()  → Delete attribute

//Properties :
//------------

// 1. innerText → changes or reads text content
// 2. innerHtml  → changes or reads HTML inside element
// 3. textContent
// 4. Attributes -> It returns the NamedNodeMmap
// 5. value → gets input field value
// 6. name   → gets input field name
// 7. getAttribute → Gets the value of an attribute.
// 8. setAttribute → Write/Update an attribute’s value.

//-------------------------------------------------------------------------------------------------

// We will Practice with the Combination of Methods and Properties.

// 1. getElementBYId()

// ✨ In short:

// getElementById = select one element by its id.

// Used for changing text, styles, or adding interactions.

// Using Method  getElementBYId() and Property innerText.

// const a = document.getElementById("h3");

// a.innerText = "hii";
// a.innerHTML = "<h1>hlo</h1>";
// a.textContent = "Hey";

// or

// document.getElementById("h3").innerText = "hii";
// document.getElementById("h3").innerHTML = "<h1>hlo</h1>";
// document.getElementById("h3").textContent = "Hey";

//-------------------------------------------------------------------------------------

// 2. getElementsBYClassName() :
//------------------------------

// It targets Classes in Html file and by using it we can changes in the selected class.
// By using its Index value.
// It returns an HTMLCollection (like an array, but not exactly).

// var a = document.getElementsByClassName("p")[0];

// a.innerText = "hii";
// a.innerHTML = "<h1>hlo</h1>";
// a.textContent = "Hey";

// console.log(a);

// or

//document.getElementsByClassName("msg")[0].innerText = "Hi Madhu 👋";
// document.getElementsByClassName("class")[0].innerHTML = "<h4>Hi Madhu 👋</h4>";
// document.getElementsByClassName("p")[0].textContent = "Hi Madhu 👋";

//------------------------------------------------------------------------------------------------------

// 3. getElementsBYTagName() :
//-----------------------------

// 👉 It is a DOM method that finds all elements with a specific HTML tag name (like <p>, <div>, <li>, etc.).
// 👉 By using its Index value.
// 👉 It returns an HTMLCollection (like an array).

// const a = document.getElementsByTagName("p")[0];
// a.innerText = "You Can Achieve";
// a.innerHTML = "<h1>You Can Achieve</h1>";
// a.textContent = "You Can Achieve";

// or

// const a = (document.getElementsByTagName("h3")[0].innerText = "hiii");
// const a = (document.getElementsByTagName("h3")[0].innerHTML =
//   "<h1>hiiiiiii</h1>");
// const a = (document.getElementsByTagName("h3")[0].textContent = "hiii");
// console.log(a);

// or

// we can also change all the values of targated elemnets in a simple way by using for loop.
//  To change every elements values, we use for loop

// let a = document.getElementsByTagName("p");

// for (let i = 0; i < a.length; i++) {
//   a[i].innerText = "Hello";
// }

// for (let i = 0; i < a.length; i++) {
//   a[i].textContent = "changed";
// }

// for (let i = 0; i < a.length; i++) {
//   a[i].innerHTML = "<h2>Hello</h2>";
// }

//---------------------------------------------------------------------------------------------

// 4. querrySelector() :
//-----------------------

// 👉 It is a DOM method that selects the first element that matches a CSS selector (id, class, tag, attribute, etc.).

// ✅ Syntax
// document.querySelector("CSS_Selector");

// ✅ Examples
// 1. Select by ID

// let a = document.querySelector("#h3");
// a.innerText = "hello";
// a.innerHTML = "<h4>hello</h4>";
// a.textContent = "hello";

// 2. Select by className

// let a = document.querySelector(".msg");
// a.innerText = "hello";
// a.innerHTML = "<h4>hello</h4>";
// a.textContent = "hello";

// 3. Select by TagName

// let a = document.querySelector("p");
// a.innerText = "changed";
// a.innerHTML = "<h4>changed</h4>";
// a.textContent = "changed";

//---------------------------------------------------

// 5. querrySelectorAll() :
//---------------------------

// 👉 It is a DOM method that selects all elements that match a CSS selector (id, class, tag, attribute, etc.).
// we must use forr loop in this method.
// 👉 It returns a NodeList (like an array) → you can loop through it.

// ✅ Syntax
// document.querySelectorAll("CSS_Selector");

// const a = document.querySelectorAll("p");
// for (let i = 0; i < a.length; i++) {
//   a[i].innerHTML = "<h1>changed the paragraph into h1 heading.</h1>";
// }

//Attributes, name, value :

// const a = document.querySelector("header").attributes.href.value;
// console.log(a);
//---------------------------------------------------------------------------------------

// 6. setAttribute() :
//----------------------

// 👉 In DOM, setAttribute() is a method that is used to add a new attribute or update an existing attribute of an HTML element.

// ✅ Syntax
// element.setAttribute("attributeName", "value");

// const a = document.querySelector("nav");

// a.setAttribute("style", "background-color : yellow");
// a.setAttribute("id", "navid");
// console.log(a);

//---------------------------------------------------------------------------

// 7. removeattribute() :
//-------------------------

// 👉 removeAttribute() is a DOM method used to remove an attribute from an HTML element.
// 👉 After removing, the element will no longer have that attribute.

// ✅ Syntax
// element.removeAttribute("attributeName");

// const a = document.querySelector(".class");
// a.removeAttribute("class");
// console.log(a);

//-----------------------------------------------------------------------

// CSS IN JS

// Syntax :
// element.style.color="blue";

// const a = document.querySelector("body");
// a.style.backgroundColor = "pink";
