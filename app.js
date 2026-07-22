const PRODUCTS = [
  {
    id: "shoe-1",
    name: "Cloud Runner Sneakers",
    category: "shoes",
    price: 89,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop",
    badge: "Bestseller",
  },
  {
    id: "shoe-2",
    name: "Classic Leather Loafers",
    category: "shoes",
    price: 129,
    image: "https://images.unsplash.com/photo-1614252235316-8a857be38a50?w=500&h=600&fit=crop",
  },
  {
    id: "shoe-3",
    name: "Trail Hiker Boots",
    category: "shoes",
    price: 149,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&h=600&fit=crop",
    badge: "New",
  },
  {
    id: "cloth-1",
    name: "Linen Summer Shirt",
    category: "clothes",
    price: 59,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b56?w=500&h=600&fit=crop",
  },
  {
    id: "cloth-2",
    name: "Merino Wool Sweater",
    category: "clothes",
    price: 79,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop",
    badge: "Bestseller",
  },
  {
    id: "cloth-3",
    name: "Tailored Wide-Leg Trousers",
    category: "clothes",
    price: 95,
    image: "https://images.unsplash.com/photo-1594633312681-425a7b956cc2?w=500&h=600&fit=crop",
  },
  {
    id: "cloth-4",
    name: "Minimalist Blazer",
    category: "clothes",
    price: 165,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=600&fit=crop",
    badge: "New",
  },
  {
    id: "bag-1",
    name: "Everyday Canvas Tote",
    category: "bags",
    price: 45,
    image: "https://images.unsplash.com/photo-1590874103328-eac89a683148?w=500&h=600&fit=crop",
  },
  {
    id: "bag-2",
    name: "Leather Crossbody Bag",
    category: "bags",
    price: 110,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop",
    badge: "Bestseller",
  },
  {
    id: "acc-1",
    name: "Gold Hoop Earrings",
    category: "accessories",
    price: 35,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=600&fit=crop",
  },
  {
    id: "acc-2",
    name: "Silk Scarf",
    category: "accessories",
    price: 42,
    image: "https://images.unsplash.com/photo-1601924994987-969e4161fb27?w=500&h=600&fit=crop",
  },
  {
    id: "acc-3",
    name: "Minimalist Watch",
    category: "accessories",
    price: 189,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop",
    badge: "New",
  },
];

const CART_KEY = "velour-cart";
const FREE_SHIPPING_MIN = 75;
const SHIPPING_COST = 6.99;

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;

  const count = getCartCount();
  badge.textContent = count;
  badge.hidden = count === 0;
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveCart(cart);
}

function updateQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    saveCart(cart.filter((entry) => entry.id !== productId));
  } else {
    saveCart(cart);
  }
}

function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.id !== productId));
}

function calculateTotals(cart) {
  const subtotal = cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  return { subtotal, shipping, total };
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("visible");

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

function renderProducts(filter = "all") {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered =
    filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (product) => `
    <article class="product-card" data-category="${product.category}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-footer">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="btn btn-add" data-id="${product.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `
    )
    .join("");

  grid.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = getProduct(btn.dataset.id);
      addToCart(btn.dataset.id);
      showToast(`${product.name} added to cart`);
      btn.textContent = "Added ✓";
      btn.classList.add("added");
      setTimeout(() => {
        btn.textContent = "Add to cart";
        btn.classList.remove("added");
      }, 1500);
    });
  });
}

function initShopPage() {
  updateCartBadge();
  renderProducts();

  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".category-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderProducts(chip.dataset.filter);
    });
  });
}

function renderCartPage() {
  const cart = getCart();
  const itemsEl = document.getElementById("cart-items");
  const layoutEl = document.getElementById("cart-layout");
  const checkoutSection = document.getElementById("checkout-section");
  const successSection = document.getElementById("order-success");

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <p>Your cart is empty.</p>
        <a href="index.html" class="btn btn-primary">Start shopping</a>
      </div>
    `;
    layoutEl.classList.add("cart-layout--empty");
    checkoutSection.hidden = true;
    successSection.hidden = true;
  } else {
    layoutEl.classList.remove("cart-layout--empty");
    checkoutSection.hidden = false;

    itemsEl.innerHTML = cart
      .map((item) => {
        const product = getProduct(item.id);
        if (!product) return "";

        return `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.name}" class="cart-item-image">
          <div class="cart-item-details">
            <span class="product-category">${product.category}</span>
            <h3>${product.name}</h3>
            <p class="cart-item-price">${formatPrice(product.price)}</p>
          </div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button type="button" class="qty-btn" data-id="${product.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn" data-id="${product.id}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-btn" data-id="${product.id}">Remove</button>
          </div>
          <span class="cart-item-total">${formatPrice(product.price * item.qty)}</span>
        </article>
      `;
      })
      .join("");

    itemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateQuantity(btn.dataset.id, Number(btn.dataset.delta));
        renderCartPage();
      });
    });

    itemsEl.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(btn.dataset.id);
        renderCartPage();
      });
    });
  }

  const { subtotal, shipping, total } = calculateTotals(cart);
  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("shipping").textContent =
    shipping === 0 ? (subtotal === 0 ? "$0.00" : "Free") : formatPrice(shipping);
  document.getElementById("total").textContent = formatPrice(total);

  const note = document.getElementById("shipping-note");
  if (subtotal > 0 && subtotal < FREE_SHIPPING_MIN) {
    note.textContent = `Add ${formatPrice(FREE_SHIPPING_MIN - subtotal)} more for free shipping.`;
  } else if (subtotal >= FREE_SHIPPING_MIN) {
    note.textContent = "You qualify for free shipping!";
  } else {
    note.textContent = "";
  }
}

function initCartPage() {
  updateCartBadge();
  renderCartPage();

  const form = document.getElementById("checkout-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const cart = getCart();
    if (cart.length === 0) return;

    saveCart([]);
    document.getElementById("cart-layout").hidden = true;
    document.getElementById("checkout-section").hidden = true;
    document.getElementById("order-success").hidden = false;
    updateCartBadge();
  });
}
