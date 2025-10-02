// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render checkout items
function renderCheckout() {
  const itemsDiv = document.getElementById("checkout-items");
  const cartCount = document.getElementById("cart-count");

  itemsDiv.innerHTML = "";

  if (cart.length === 0) {
    itemsDiv.innerHTML = `<p>Your cart is empty.</p>`;
  } else {
    cart.forEach(item => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>PKR ${item.price} x ${item.quantity}</p>
        </div>
        <strong>PKR ${item.price * item.quantity}</strong>
      `;
      itemsDiv.appendChild(div);
    });
  }

  if (cartCount) cartCount.innerText = getTotalItems();
  updateSummary();
}

// Update summary totals
function updateSummary() {
  const subtotal = document.getElementById("subtotal");
  const tax = document.getElementById("tax");
  const total = document.getElementById("total");

  let sub = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let taxAmount = Math.round(sub * 0.18); // 18% GST
  let totalAmount = sub + taxAmount;

  subtotal.innerText = `PKR ${sub}`;
  tax.innerText = `PKR ${taxAmount}`;
  total.innerText = `PKR ${totalAmount}`;
}

// Place order
document.getElementById("checkout-form").addEventListener("submit", function(e) {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const order = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
    items: cart,
    total: document.getElementById("total").innerText
  };

  // Show success message
  alert("Thank you, " + order.name + "! Your order has been placed.");

  // Clear cart
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));

  // Redirect to Thank You page
  window.location.href = "thankyou.html";
});

// Helpers
function getTotalItems() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Init render
renderCheckout();
