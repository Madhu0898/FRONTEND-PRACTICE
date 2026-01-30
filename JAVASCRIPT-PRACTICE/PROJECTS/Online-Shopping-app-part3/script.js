"use strict";

// What we will see and practice in this part

// Online Shopping App Part1 :

const productsContainer = document.getElementById("productsContainer");
const feedbackElement = document.getElementById("feedback");

const products = [
  { id: 1, name: "laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Tablet", price: 10000 },
  { id: 4, name: "smartwatch", price: 5000 },
  { id: 5, name: "Headphones", price: 1000 },
];

products.forEach(function (product) {
  //   const productRow = `
  // <div class="product-row">
  //   <p>${product.name} - Rs. ${product.price}</p>
  //   <button>Add to Cart</button>
  // </div>
  // `;
  //   productsContainer.insertAdjacentHTML("beforeend", productRow);

  const { id, name, price } = product;

  const divElement = document.createElement("div");
  divElement.className = "product-row";
  divElement.innerHTML = `<p>${name} - Rs. ${price}</p>
<button onclick ="addToCart(${product.id})">Add to Cart</button>`;
  productsContainer.appendChild(divElement);
});

function addToCart(id) {
  // console.log("add to cart clicked", id);
  const productTOAdd = products.find(function (product) {
    return product.id === id;
  });
}
