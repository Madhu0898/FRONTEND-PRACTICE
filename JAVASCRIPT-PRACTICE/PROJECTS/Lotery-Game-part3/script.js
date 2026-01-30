"use strict";

// What we will see and practice in this part

//

//------------------------------------------------------------------------------------------------

const result = document.getElementById("result");
const btn1 = document.getElementById("btn1");
const lotterySheetContainer = document.getElementById("lotterySheetContainer");

const tapSound = new Audio("tap.wav");
const completedSound = new Audio("GameCompleted.wav");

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
  for (let i = 1; i <= 50; i++) {
    document.getElementById(i).classList.remove("winningBox");
  }
  result.textContent = "Please Wait....";

  // setTimeout(function () {
  // let randomNum = Math.random() * 50;
  // let drawnNum = Math.floor(randomNum) + 1;
  // let gift = gifts[drawnNum - 1];
  // result.textContent = `Congratullations You Number is "${drawnNum}",  You Have Won "${gift}"`;
  // document.getElementById(drawnNum).classList.add("winningBox");
  // }, 5000);

  let secondsCount = 0;
  const IntervalId = setInterval(function () {
    tapSound.pause();
    tapSound.currentTime = 0;
    tapSound.play();
    secondsCount = secondsCount + 1;
    const randomBox = Math.floor(Math.random() * 50) + 1;
    console.log(randomBox);
    for (let i = 1; i <= 50; i++) {
      if (i === randomBox) {
        document.getElementById(i).classList.add("highlightedBox");
      } else {
        document.getElementById(i).classList.remove("highlightedBox");
      }
    }

    if (secondsCount === 5) {
      let randomNum = Math.random() * 50;
      let drawnNum = Math.floor(randomNum) + 1;
      let gift = gifts[drawnNum - 1];
      result.textContent = `Congratullations You Number is "${drawnNum}",  You Have Won "${gift}"`;
      document.getElementById(randomBox).classList.remove("highlightedBox");
      document.getElementById(drawnNum).classList.add("winningBox");
      completedSound.pause();
      completedSound.currentTime = 0;
      completedSound.play();
      clearInterval(IntervalId);
    }
  }, 1000);
});

gifts.forEach(function (value, i) {
  const boxElement = `<div class="box" id=${i + 1}>${i + 1}. ${value}</div>`;
  // console.log(boxElement);
  lotterySheetContainer.insertAdjacentHTML("beforeend", boxElement);
});
