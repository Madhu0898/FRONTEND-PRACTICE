"use strict";

// What we will see and practice in this part

// math.random() //  Returns a pseudorandom number between 0 and 1. 

// math.floor()    // Rounds a number down to the nearest integer

//  math.ceil()   // Rounds a number upto the nearest integer
//----------------------------------------------------------------------

// We are going to develope a Lottery game so we can understand the above methods properly.


const result = document.getElementById("result");
const btn1 = document.getElementById("btn1");

const gifts = [
    "₹100 Cash",
    "Toy Car",
    "Chocolate Box",
    "₹500 Cash",
    "Smartphone Cover",
    "Book",
    "Headphones",
    "₹50 Cash",
    "Gift Voucher",
    "Watch",
    "Teddy Bear",
    "Blutooth Speaker",
    "Movie Tickets",
    "₹200 Cash",
    "Puzzele Game",
    "Perfume",
    "Sunglasses",
    "₹1000 Cash",
    "Biard Game",
    "Fitness Band",
    "Digital Clock",
    "Lamp",
    "Shopping",
    "Laptop Bag",
    "Wireless Mouse",
    "Travel Mug",
    "Notebook Set",
    "Gamming Mouse",
    "₹250 Cash",
    "Key Chain",
    "Water Bottle",
    "Portable Charger",
    "Desk Organiser",
    "Coocking Set",
    "Action Figure",
    "₹300 Cash",
    "Travel Pillow",
    "Mini Backpack",
    "Personalized Mug",
    "Gamming Controller",
    "Cammera strap",
    "Toy Robot",
    "₹750 Cash",
    "Sport Equipment",
    "Pen Set",
    "Blutooth Earbuds",
    "Digital Photo Frame",
    "Wallet",
    "Backpack",
    "Gift Hamper",

];


btn1.addEventListener("click", function(){
  let randomNum = Math.random() * 50;
//   console.log(randomNum); 
//   console.log(Math.floor(randomNum) + 1);
//   console.log(Math.ceil(randomNum));
let drawnNum = Math.floor(randomNum) + 1;
let gift = gifts[drawnNum - 1];
result.textContent = `Congratullations You Number is ${drawnNum},  You Have Won ${gift}`;


});


