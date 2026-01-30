"use strict";

// What we will see and practice in this part



const result = document.getElementById("result");

const btn1 = document.getElementById("btn1");

let gifts = ["Watch","Samrtphone","Smartwatch","Bat","Ball","Shoes","IndianJersey","CricketKit","WaterBottle","Cap",];

btn1.addEventListener("click", function(){

  let randomNum = Math.random() * 10;
  let drawnNum = Math.floor(randomNum) + 1;
let gift = gifts[drawnNum - 1];
result.textContent = `Congratullations You Number is ${drawnNum},  You Have Won ${gift}`;
 
});