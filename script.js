
// ================== LOAD DATA ==================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// ================== PRODUCTS ==================
const products = [
  {
    name: "T-Shirt",
    price: 499,
    image: "images/tshirt.jpg",
    rating: 4,
    category: "T-Shirts"
  },

  {
    name: "Hoodie",
    price: 999,
    image: "images/hoodie.jpg",
    rating: 5,
    category: "Hoodies"
  },

  {
    name: "Jacket",
    price: 1499,
    image: "images/jacket.jpg",
    rating: 4,
    category: "Jackets"
  }
];

// ================== ELEMENTS ==================
const productContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const totalDisplay = document.getElementById("total");
const wishlistContainer = document.getElementById("wishlist");

// ================== SHOW PRODUCTS ==================
function showProducts(items = products) {

  if (!productContainer) return;

  productContainer.innerHTML = "";

  items.forEach((p, index) => {

    productContainer.innerHTML += `
      <div class="product" onclick="openProduct(${index})">

        <img src="${p.image}">

        <h3>${p.name}</h3>

        <p>
          ₹${p.price}
          ⭐${"⭐".repeat(p.rating)}
        </p>

        <button onclick="event.stopPropagation(); addToCart(${index})">
          Add to Cart
        </button>

        <button onclick="event.stopPropagation(); addToWishlist(${index})">
          ❤️
        </button>

      </div>
    `;
  });
}

// ================== CART ==================
function addToCart(index) {

  const product = {
    ...products[index],
    quantity: 1
  };

  cart.push(product);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  displayCart();
  updateCartCount();
}

function displayCart() {

  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  let total = 0;

  cart.forEach((item, i) => {

    total += item.price * item.quantity;

    cartContainer.innerHTML += `

      <div class="cart-item">

        <div>
          <strong>${item.name}</strong>
          <p>₹${item.price}</p>
        </div>

        <div>

          <button onclick="decreaseQty(${i})">-</button>

          <span>${item.quantity}</span>

          <button onclick="increaseQty(${i})">+</button>

        </div>

      </div>

    `;
  });

  totalDisplay.innerText = "Total: ₹" + total;
}

// ================== QUANTITY ==================
function increaseQty(index) {

  cart[index].quantity++;

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  displayCart();
  updateCartCount();
}

function decreaseQty(index) {

  if (cart[index].quantity > 1) {

    cart[index].quantity--;

  } else {

    cart.splice(index, 1);

  }

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  displayCart();
  updateCartCount();
}

// ================== REMOVE ITEM ==================
function removeItem(index) {

  cart.splice(index, 1);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  displayCart();
  updateCartCount();
}

// ================== WISHLIST ==================
function addToWishlist(index) {

  wishlist.push(products[index]);

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  displayWishlist();
}

function displayWishlist() {

  if (!wishlistContainer) return;

  wishlistContainer.innerHTML = "";

  wishlist.forEach((item, i) => {

    wishlistContainer.innerHTML += `

      <div class="product">

        <img src="${item.image}">

        <h3>${item.name}</h3>

        <p>₹${item.price}</p>

        <button onclick="removeFromWishlist(${i})">
          Remove ❌
        </button>

      </div>

    `;
  });
}

function removeFromWishlist(index) {

  wishlist.splice(index, 1);

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  displayWishlist();
}

// ================== NAVIGATION ==================
function openProduct(index) {

  window.location.href =
    `product.html?id=${index}`;
}

// ================== SEARCH ==================
function searchProducts() {

  let input =
    document.getElementById("search")
    .value
    .toLowerCase();

  let productCards =
    document.querySelectorAll(".product");

  productCards.forEach(card => {

    let name =
      card.querySelector("h3")
      .innerText
      .toLowerCase();

    card.style.display =
      name.includes(input)
      ? "block"
      : "none";
  });
}

// ================== CART SIDEBAR ==================
function toggleCart() {

  const sidebar =
    document.getElementById("cartSidebar");

  if (sidebar) {

    sidebar.classList.toggle("active");

  }
}

// ================== CHECKOUT ==================
function checkout() {

  if (cart.length === 0) {

    alert("Cart is empty!");

    return;
  }

  window.location.href = "checkout.html";
}

// ================== UPDATE CART COUNT ==================
function updateCartCount() {

  const count =
    document.getElementById("cartCount");

  if (count) {

    const totalItems = cart.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    count.innerText = totalItems;
  }
}

// ================= DARK MODE =================
function toggleDarkMode() {

  document.body.classList.toggle("dark-mode");

  if (
    document.body.classList.contains("dark-mode")
  ) {

    localStorage.setItem("theme", "dark");

  } else {

    localStorage.setItem("theme", "light");
  }
}

if (
  localStorage.getItem("theme") === "dark"
) {

  document.body.classList.add("dark-mode");
}

// ================= FILTER PRODUCTS =================
function filterProducts(category) {

  if (!productContainer) return;

  if (category === "All") {

    showProducts();

  } else {

    const filteredProducts =
      products.filter(
        product =>
          product.category === category
      );

    showProducts(filteredProducts);
  }
}

// ================= MOBILE MENU =================
function toggleMenu() {

  const nav =
    document.getElementById("navMenu");

  nav.classList.toggle("active");
}

// ================= LOADER =================
window.addEventListener("load", () => {

  setTimeout(() => {

    document.getElementById("loader")
      .style.display = "none";

  }, 1000);
});

// ================= LOAD ON START =================
showProducts();
displayCart();
displayWishlist();
updateCartCount();
localStorage.clear();