// === Load cart from localStorage or sample data ===
let cart = JSON.parse(localStorage.getItem("cart")) || [
  {
    id: 1,
    name: "Turmeric Powder",
    description: "Premium organic turmeric",
    price: 250,
    quantity: 1,
    image: "images/thumeric-powder-2.jpg"
  },
  {
    id: 2,
    name: "Red Chilli Powder",
    description: "Spicy red chilli powder",
    price: 150,
    quantity: 1,
    image: "images/red-chilli-powder.jpg"
  },
  {
    id: 3,
    name: "Cumin Seeds",
    description: "Whole cumin seeds",
    price: 120,
    quantity: 1,
    image: "images/cumin-seeds.jpg"
  }
];

// === Save cart to localStorage ===
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Render cart items
function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const emptyCart = document.getElementById("empty-cart");

  // Clear old cart items
  cartItems.querySelectorAll(".cart-item").forEach(el => el.remove());

  if (cart.length === 0) {
    emptyCart.style.display = "block";
  } else {
    emptyCart.style.display = "none";
    cart.forEach(item => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <p>PKR ${item.price}</p>
        </div>
        <div class="cart-actions">
          <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
          <strong>PKR ${item.price * item.quantity}</strong>
          <button class="remove" onclick="removeItem(${item.id})">Remove</button>
        </div>
      `;
      cartItems.appendChild(div);
    });
  }

  updateSummary();
  saveCart();
}

// Update summary
function updateSummary() {
  const subtotal = document.getElementById("subtotal");
  const tax = document.getElementById("tax");
  const total = document.getElementById("total");

  let sub = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let taxAmount = Math.round(sub * 0.18);
  let totalAmount = sub + taxAmount;

  subtotal.innerText = `PKR ${sub}`;
  tax.innerText = `PKR ${taxAmount}`;
  total.innerText = `PKR ${totalAmount}`;
}

// Update quantity
function updateQuantity(id, newQuantity) {
  if (newQuantity <= 0) {
    removeItem(id);
    return;
  }
  cart = cart.map(item =>
    item.id === id ? { ...item, quantity: newQuantity } : item
  );
  renderCart();
}

// Remove item
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

// Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Proceeding to checkout...");
    // window.location.href = "checkout.html"; // optional redirect
  }
}

// Continue Shopping
function continueShopping() {
  window.location.href = "index.html"; // back to home/shop
}

// Initial render
renderCart();



// Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    // save cart before redirect
    saveCart();
    window.location.href = "checkout.html"; 
  }
}



// === Add to Cart Button Click ===
// === Add to Cart Button Click ===
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const id = parseInt(button.getAttribute("data-id"));
    const name = button.getAttribute("data-name");
    const price = parseInt(button.getAttribute("data-price"));
    const image = button.getAttribute("data-image");

    let existing = cart.find(item => item.id === id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id,
        name,
        description: "", 
        price,
        quantity: 1,
        image
      });
    }

    saveCart();

    // ✅ Alert ke baad cart page pe bhej do
    alert(`${name} added to cart!`);
    window.location.href = "cart.html";
  });
});


document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      console.log("Add to cart clicked");
    });
  });
});
