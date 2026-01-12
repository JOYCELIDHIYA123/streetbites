let cart = JSON.parse(localStorage.getItem("cart")) || [];

function buy(product) {
  let item = cart.find(p => p.name === product);

  if (item) {
    item.qty++;
  } else {
    cart.push({ name: product, price: getPrice(product), qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product + " added to cart 🍔");
}

function getPrice(product) {
  if (product === "Veg Burger") return 120;
  if (product === "Chicken Roll") return 150;
  if (product === "Fried Rice") return 180;
  if (product === "Cold Juice") return 80;
  return 0;
}

function loadCart() {
  let tbody = document.getElementById("cart-items");
  if (!tbody) return;

  let total = 0;
  tbody.innerHTML = "";

  cart.forEach((item, index) => {
    let itemTotal = item.price * item.qty;
    total += itemTotal;

    tbody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>
          <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
          ${item.qty}
          <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
        </td>
        <td>₹${itemTotal}</td>
        <td>
          <button class="remove-btn" onclick="removeItem(${index})">X</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("grand-total").innerText = total;
}

function changeQty(index, value) {
  cart[index].qty += value;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

loadCart();
