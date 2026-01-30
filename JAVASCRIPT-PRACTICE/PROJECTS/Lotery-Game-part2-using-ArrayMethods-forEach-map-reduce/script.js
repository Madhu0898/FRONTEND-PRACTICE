"use strict";

// What we will see and practice in this part

//

//------------------------------------------------------------------------------------------------

const result = document.getElementById("result");
const btn1 = document.getElementById("btn1");
const lotterySheetContainer = document.getElementById("lotterySheetContainer");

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

btn1.addEventListener("click", function () {
  let randomNum = Math.random() * 50;
  //   console.log(randomNum);
  //   console.log(Math.floor(randomNum) + 1);
  //   console.log(Math.ceil(randomNum));
  let drawnNum = Math.floor(randomNum) + 1;
  let gift = gifts[drawnNum - 1];
  result.textContent = `Congratullations You Number is "${drawnNum}",  You Have Won "${gift}"`;
});

gifts.forEach(function (value, i) {
  const boxElement = `<div class="box">${i + 1}. ${value}</div>`;
  console.log(boxElement);
  lotterySheetContainer.insertAdjacentHTML("beforeend", boxElement);
});
