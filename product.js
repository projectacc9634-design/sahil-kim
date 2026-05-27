// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// Products list (✅ rating added properly)
const products = [
  { name: "T-Shirt", price: 499, image: "images/tshirt.jpg", rating: 4 },
  { name: "Hoodie", price: 999, image: "images/hoodie.jpg", rating: 5 },
  { name: "Jacket", price: 1499, image: "images/jacket.jpg", rating: 4 }
];

// Get selected product
const product = products[productId];

// 🛑 Safety check
if (!product) {
  document.body.innerHTML = "<h2 style='text-align:center;'>Product not found</h2>";
  throw new Error("Invalid product ID");
}

// Show data on page
document.getElementById("productName").innerText = product.name;
document.getElementById("productImage").src = product.image;

// ✅ Price + rating together
document.getElementById("productPrice").innerHTML =
  "₹" + product.price + " " + "⭐".repeat(product.rating);

// Add to cart
function addToCartFromPage() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
}

// Buy Now
function buyNow() {
  let cart = [product];
  localStorage.setItem("cart", JSON.stringify(cart));

  window.location.href = "checkout.html";
}