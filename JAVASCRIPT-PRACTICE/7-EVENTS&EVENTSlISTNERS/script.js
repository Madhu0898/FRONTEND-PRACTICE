"Use strict";

// Events and Event Listners

// Events are notifications of user activity or browser state.

// We use events to make pages interactive (e.g., clicks, input changes, page load).

// Three ways to attach events: inline HTML, JS property, or addEventListener().

// Examples: alert on click, change color on hover, log key press—each done in one line.

// 1. Mouse Events

// Triggered by mouse interactions. Examples:

// click – when user clicks an element

// dblclick – on double-click

// mousedown / mouseup – when pressing / releasing mouse button

// mouseover / mouseout – when cursor enters or leaves an element

// 2. Keyboard Events

// Triggered by keyboard actions. Examples:

// keydown – when a key is pressed

// keypress – after keydown, for character-generating keys

// keyup – when a key is released

// 3. Form & Input Events

// Engaged when users interact with form elements. Examples:

// change – when input value changes and loses focus

// submit / reset – when forms are submitted or reset

// focus / blur – when element gains or loses focus

// select – when text inside an input or textarea is selected

// const darkTheme = function () {
//   document.querySelector("body").style.backgroundColor = "grey";
// };

// const lightTheme = function () {
//   document.querySelector("body").style.backgroundColor = "white";
// };

// function elehover(element) {
//   element.style.backgroundColor = "yellow";
// }

// function eleout(item) {
//   item.style.backgroundColor = "white";
// }

const a = document.getElementById("loginBtn");

const b = document.getElementById("loginSection");

const c = document.getElementsByClassName("mouse-over");

const d = document.getElementById("closeBtn");

a.onclick = showLogin;

a.addEventListener("click", function showLogin() {
  c.style.display = "none";
  b.style.display = "block";
});

d.onclick = hideLogin;

d.addEventListener("click", function hideLogin() {
  c.style.display = "block";
  b.style.display = "block";
});
