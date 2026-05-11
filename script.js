   const products = [
  { id: 1, name: "Phone Stand", price: 10, image: "Pictures/3D-Printed-Phone-Stands-6.jpg" },
  { id: 2, name: "Custom Keychain", price: 5, image: "Pictures/Great ball.jpg" },
];

function renderProducts() {
  const container = document.getElementById("products");

  if (!container) return; 

  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Custom 3D printed item</p>
      <div class="price">$${product.price}</div>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}


function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartBadge(); 

  alert("Item added to cart!");
}

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartLink = document.getElementById("cart-link");

  if (!cartLink) return;

  let totalItems = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
  });

  cartLink.textContent = `Cart (${totalItems})`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartBadge();
});

