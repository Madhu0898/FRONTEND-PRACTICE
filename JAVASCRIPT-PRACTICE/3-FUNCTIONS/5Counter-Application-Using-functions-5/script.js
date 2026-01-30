"use strict";

// What we will see and practice in this part

// Counter-Application-Using-functions

// Goal is to take initial value is 0.
// Increment+1/increase the number while clicking on the button and,
// Decrement-1/decrease the number while clicking on the button.
// Increment+5/increase the number by 5 while clicking on the button and,
// Decrement-5/decrease the number by 5 while clicking on the button.

let counter = 0;

const resultElement = document.getElementById("resultElement");
const resetbtn = document.getElementById("resetbtn");
const incrementbtn = document.getElementById("incrementbtn");
const decrementbtn = document.getElementById("decrementbtn");
const increment5btn = document.getElementById("increment5btn");
const decrement5btn = document.getElementById("decrement5btn");

resetbtn.addEventListener("dblclick", function () {
  counter = counter = 0;
  resultElement.textContent = counter;
});

incrementbtn.addEventListener("click", function () {
  resultElement.textContent = ++counter;
});

decrementbtn.addEventListener("click", function () {
  if (counter > 0) {
    resultElement.textContent = --counter;
  }
});

increment5btn.addEventListener("click", function () {
  counter = counter + 5;
  resultElement.textContent = counter;
});

decrement5btn.addEventListener("click", function () {
  if (counter > 4) {
    counter = counter - 5;
    resultElement.textContent = counter;
  }
});
