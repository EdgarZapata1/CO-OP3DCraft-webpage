const products = [
  { id: 1, name: "Phone Stand", price: 10, image: "Pictures/3D-Printed-Phone-Stands-6.jpg" },
  { id: 2, name: "Custom Keychain", price: 5, image: "Pictures/Great ball.jpg" },
];

function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");

  container.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const itemTotal = product.price * item.quantity;
    total += itemTotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Price: $${product.price}</p>
      <p>Quantity: ${item.quantity}</p>
      <p>Subtotal: $${itemTotal}</p>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    `;

    container.appendChild(div);
  });

  totalEl.innerText = "Total: $" + total;
}

function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart.filter(item => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));

  loadCart();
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

loadCart();
updateCartBadge();