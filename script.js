/* =====================================================
   StyleRack - Online Clothing Showcase
   Vanilla JavaScript (beginner friendly)
   ===================================================== */

/* ---------- 1. PRODUCT DATA (array of objects) ---------- */
const products = [
  { id: 1,  name: "Classic White Tee",      price: 799,  category: "Men",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80" },
  { id: 2,  name: "Urban Black Hoodie",     price: 1999, category: "Men",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80" },
  { id: 3,  name: "Formal Beige Shirt",     price: 1499, category: "Men",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80" },
  { id: 4,  name: "Premium Leather Jacket", price: 4999, category: "Men",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80" },
  { id: 5,  name: "Tailored Grey Blazer",   price: 3999, category: "Men",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80" },
  { id: 6,  name: "Floral Summer Dress",    price: 2499, category: "Women",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80" },
  { id: 7,  name: "Elegant Evening Gown",   price: 5999, category: "Women",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80" },
  { id: 8,  name: "Cozy Knit Sweater",      price: 1799, category: "Women",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80" },
  { id: 9,  name: "Casual Chic Top",        price: 1199, category: "Women",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80" },
  { id: 10, name: "Designer Handbag",       price: 3499, category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80" },
  { id: 11, name: "Classic Sunglasses",     price: 999,  category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80" },
  { id: 12, name: "Minimal Wrist Watch",    price: 2799, category: "Accessories",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80" },
  { id: 13, name: "Street Style Sneakers",  price: 2999, category: "Accessories",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
  { id: 14, name: "Trendy Women's Jacket",  price: 3299, category: "Women",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80" }
];

/* ---------- 2. GLOBAL VARIABLES ---------- */
let cart = [];                 // the cart is a JavaScript array
let currentCategory = "All";   // selected category filter
let searchText = "";           // text typed in search bar

/* ---------- 3. GET HTML ELEMENTS ---------- */
const productGrid     = document.getElementById("productGrid");
const noResults       = document.getElementById("noResults");
const searchInput     = document.getElementById("searchInput");
const filterButtons   = document.querySelectorAll(".filter-btn");
const navLinkItems    = document.querySelectorAll(".nav-links a");
const navLinks        = document.getElementById("navLinks");
const menuBtn         = document.getElementById("menuBtn");
const shopNowBtn      = document.getElementById("shopNowBtn");

const cartBtn         = document.getElementById("cartBtn");
const cartCount       = document.getElementById("cartCount");
const cartPanel       = document.getElementById("cartPanel");
const cartItems       = document.getElementById("cartItems");
const cartTotal       = document.getElementById("cartTotal");
const overlay         = document.getElementById("overlay");
const closeCartBtn    = document.getElementById("closeCartBtn");
const clearCartBtn    = document.getElementById("clearCartBtn");
const checkoutBtn     = document.getElementById("checkoutBtn");

const checkoutModal   = document.getElementById("checkoutModal");
const closeCheckoutBtn= document.getElementById("closeCheckoutBtn");
const checkoutSummary = document.getElementById("checkoutSummary");
const summaryList     = document.getElementById("summaryList");
const summarySubtotal = document.getElementById("summarySubtotal");
const summaryTotal    = document.getElementById("summaryTotal");
const placeOrderBtn   = document.getElementById("placeOrderBtn");
const orderConfirmation = document.getElementById("orderConfirmation");
const orderIdText     = document.getElementById("orderId");
const continueBtn     = document.getElementById("continueBtn");

/* ---------- 4. HELPER FUNCTIONS ---------- */

// Format a number as Indian Rupees, e.g. 1999 -> ₹1,999
function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// If an image fails to load, show a simple grey placeholder (fallback)
function setFallback(imgElement, name) {
  imgElement.addEventListener("error", function () {
    imgElement.onerror = null; // avoid infinite loop
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'>" +
      "<rect width='100%' height='100%' fill='#e8dcc8'/>" +
      "<text x='50%' y='50%' font-family='Arial' font-size='22' fill='#111' " +
      "text-anchor='middle'>" + name + "</text></svg>";
    imgElement.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  });
}

/* ---------- 5. SHOW PRODUCTS (DOM manipulation) ---------- */
function displayProducts() {
  productGrid.innerHTML = ""; // clear old products

  // Keep only products that match the category AND the search text
  const filtered = products.filter(function (product) {
    const matchCategory = currentCategory === "All" || product.category === currentCategory;
    const matchSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Show a message if nothing matches
  noResults.style.display = filtered.length === 0 ? "block" : "none";

  // Create a <figure> card for each product
  filtered.forEach(function (product) {
    const figure = document.createElement("figure");
    figure.className = "product-card";

    // Image area
    const imgWrap = document.createElement("div");
    imgWrap.className = "img-wrap";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";
    setFallback(img, product.name);

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = product.category;

    imgWrap.appendChild(img);
    imgWrap.appendChild(badge);

    // Caption area (<figcaption>)
    const caption = document.createElement("figcaption");

    const nameEl = document.createElement("h3");
    nameEl.className = "product-name";
    nameEl.textContent = product.name;

    const priceEl = document.createElement("p");
    priceEl.className = "product-price";
    priceEl.textContent = formatPrice(product.price);

    const addBtn = document.createElement("button");
    addBtn.className = "add-btn";
    addBtn.textContent = "Add to Cart";
    addBtn.addEventListener("click", function () {
      addToCart(product.id);
    });

    caption.appendChild(nameEl);
    caption.appendChild(priceEl);
    caption.appendChild(addBtn);

    figure.appendChild(imgWrap);
    figure.appendChild(caption);
    productGrid.appendChild(figure);
  });
}

/* ---------- 6. CART FUNCTIONS ---------- */

// Add a product to the cart array
function addToCart(productId) {
  // Check if the product is already in the cart
  const existingItem = cart.find(function (item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity++;           // already there: increase quantity
  } else {
    const product = products.find(function (p) {
      return p.id === productId;
    });
    // Copy product details and add quantity
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  updateCart();
}

// Increase or decrease quantity (change is +1 or -1)
function changeQuantity(productId, change) {
  const item = cart.find(function (i) {
    return i.id === productId;
  });
  if (!item) return;

  item.quantity += change;

  // If quantity becomes 0, remove the item
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  updateCart();
}

// Remove an item from the cart array
function removeFromCart(productId) {
  cart = cart.filter(function (item) {
    return item.id !== productId;
  });
  updateCart();
}

// Calculate total price
function getTotal() {
  let total = 0;
  cart.forEach(function (item) {
    total += item.price * item.quantity;
  });
  return total;
}

// Calculate total number of items
function getItemCount() {
  let count = 0;
  cart.forEach(function (item) {
    count += item.quantity;
  });
  return count;
}

// Refresh the cart display, count and total (called after every change)
function updateCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    // Empty cart message
    cartItems.innerHTML =
      "<div class='empty-cart'><div class='big'>🛍️</div>" +
      "<p>Your cart is empty.</p><p>Add some stylish items!</p></div>";
  } else {
    cart.forEach(function (item) {
      const row = document.createElement("div");
      row.className = "cart-item";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      setFallback(img, item.name);

      const info = document.createElement("div");
      info.className = "cart-info";

      const title = document.createElement("h4");
      title.textContent = item.name;

      const price = document.createElement("p");
      price.className = "item-price";
      price.textContent = formatPrice(item.price) + " x " + item.quantity +
                          " = " + formatPrice(item.price * item.quantity);

      // Quantity controls
      const controls = document.createElement("div");
      controls.className = "qty-controls";

      const minusBtn = document.createElement("button");
      minusBtn.className = "qty-btn";
      minusBtn.textContent = "−";
      minusBtn.addEventListener("click", function () {
        changeQuantity(item.id, -1);
      });

      const qty = document.createElement("span");
      qty.textContent = item.quantity;

      const plusBtn = document.createElement("button");
      plusBtn.className = "qty-btn";
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", function () {
        changeQuantity(item.id, 1);
      });

      controls.appendChild(minusBtn);
      controls.appendChild(qty);
      controls.appendChild(plusBtn);

      info.appendChild(title);
      info.appendChild(price);
      info.appendChild(controls);

      // Remove button
      const removeBtn = document.createElement("button");
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", function () {
        removeFromCart(item.id);
      });

      row.appendChild(img);
      row.appendChild(info);
      row.appendChild(removeBtn);
      cartItems.appendChild(row);
    });
  }

  // Update total and count in real time
  cartTotal.textContent = formatPrice(getTotal());
  cartCount.textContent = getItemCount();
}

/* ---------- 7. CART PANEL OPEN / CLOSE ---------- */
function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}

/* ---------- 8. CHECKOUT ---------- */
function openCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add some items first!");
    return;
  }

  // Build the order summary list
  summaryList.innerHTML = "";
  cart.forEach(function (item) {
    const row = document.createElement("div");
    row.className = "summary-item";
    row.innerHTML =
      "<span>" + item.name + " x " + item.quantity + "</span>" +
      "<span>" + formatPrice(item.price * item.quantity) + "</span>";
    summaryList.appendChild(row);
  });

  summarySubtotal.textContent = formatPrice(getTotal());
  summaryTotal.textContent = formatPrice(getTotal());

  // Show summary, hide confirmation
  checkoutSummary.classList.remove("hidden");
  orderConfirmation.classList.add("hidden");

  closeCart();
  checkoutModal.classList.add("show");
}

function closeCheckout() {
  checkoutModal.classList.remove("show");
}

function placeOrder() {
  // Create a random order ID
  const orderId = "SR" + Math.floor(100000 + Math.random() * 900000);
  orderIdText.textContent = orderId;

  // Show confirmation message
  checkoutSummary.classList.add("hidden");
  orderConfirmation.classList.remove("hidden");

  // Empty the cart after the order
  cart = [];
  updateCart();
}

/* ---------- 9. EVENT LISTENERS ---------- */

// Category filter buttons
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setCategory(button.dataset.category);
  });
});

// Change category and update the buttons + products
function setCategory(category) {
  currentCategory = category;
  filterButtons.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  displayProducts();
}

// Navbar links (Home / Men / Women / Accessories)
navLinkItems.forEach(function (link) {
  link.addEventListener("click", function () {
    setCategory(link.dataset.filter);
    navLinks.classList.remove("open"); // close mobile menu
  });
});

// Mobile menu button
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Search bar - runs every time the user types
searchInput.addEventListener("input", function () {
  searchText = searchInput.value.trim();
  displayProducts();
});

// Shop Now button scrolls to products
shopNowBtn.addEventListener("click", function () {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

// Cart panel buttons
cartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

clearCartBtn.addEventListener("click", function () {
  cart = [];
  updateCart();
});

// Checkout buttons
checkoutBtn.addEventListener("click", openCheckout);
closeCheckoutBtn.addEventListener("click", closeCheckout);
placeOrderBtn.addEventListener("click", placeOrder);
continueBtn.addEventListener("click", function () {
  closeCheckout();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

// Close checkout when clicking outside the white box
checkoutModal.addEventListener("click", function (event) {
  if (event.target === checkoutModal) {
    closeCheckout();
  }
});

/* ---------- 10. START THE PAGE ---------- */
displayProducts(); // show all products when page loads
updateCart();      // show empty cart message and 0 count