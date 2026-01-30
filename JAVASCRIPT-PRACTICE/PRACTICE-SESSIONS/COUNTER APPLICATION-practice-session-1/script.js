"use strict";

// What we will see and practice in this part

let counter = 0;

const resetbtn = document.getElementById("resetbtn");
const incrementbtn = document.getElementById("incrementbtn");
const decrementbtn = document.getElementById("decrementbtn");
const resultElement = document.getElementById("resultElement");


resetbtn.addEventListener("click", function(){
    counter = counter = 0;
    resultElement.textContent = counter;
});

incrementbtn.addEventListener("click", function(){
    counter = counter + 1;
    resultElement.textContent = counter;
});

decrementbtn.addEventListener("click", function(){
    counter = counter -1;
    resultElement.textContent = counter;
});