const CART_KEY = "shop_cart";

function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

function getItemPrice(item) {
  const salePrice = toNumber(item?.salePrice ?? item?.sale_price ?? 0);
  const basePrice = toNumber(item?.price ?? 0);
  return salePrice > 0 ? salePrice : basePrice;
}

function normalizeCartItem(product, qty = 1) {
  const candidatePrice =
    product?.salePrice ??
    product?.sale_price ??
    product?.discountPrice ??
    product?.price ??
    product?.product_price ??
    product?.unit_price ??
    0;

  const originalPrice = toNumber(
    product?.price ??
    product?.product_price ??
    product?.unit_price ??
    product?.base_price ??
    0
  );

  const salePrice = toNumber(candidatePrice ?? 0);
  const displayPrice = salePrice > 0 ? salePrice : originalPrice;

  return {
    id: product?.id ?? product?.product_id ?? product?.slug,
    slug: product?.slug ?? null,
    product_name: product?.product_name ?? product?.name ?? product?.title ?? "Unnamed product",
    price: originalPrice || displayPrice,
    salePrice: displayPrice,
    image: product?.image ?? product?.image_url ?? null,
    qty: Math.max(1, toNumber(qty ?? product?.qty ?? 1)),
  };
}

export function getCartItems() {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveCartItems(cartItems) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  window.dispatchEvent(new Event("cart:updated"));
}

export function addToCart(product, qty = 1) {
  const cartItems = getCartItems();
  const normalizedItem = normalizeCartItem(product, qty);
  const existingItem = cartItems.find((item) => String(item.id) === String(normalizedItem.id));

  if (existingItem) {
    existingItem.qty += normalizedItem.qty;
  } else {
    cartItems.push(normalizedItem);
  }

  saveCartItems(cartItems);
  showToast(`${normalizedItem.product_name} added to cart`, "cart");
  return cartItems;
}

export function updateCartItemQty(productId, qty) {
  const cartItems = getCartItems();
  const nextQty = Math.max(1, Number(qty) || 1);
  const updatedItems = cartItems.map((item) =>
    String(item.id) === String(productId) ? { ...item, qty: nextQty } : item
  );

  saveCartItems(updatedItems);
  return updatedItems;
}

export function removeFromCart(productId) {
  const cartItems = getCartItems().filter((item) => String(item.id) !== String(productId));
  saveCartItems(cartItems);
  return cartItems;
}

export function clearCart() {
  saveCartItems([]);
  return [];
}

export function calculateTotals(cartItems = []) {
  const subtotal = (cartItems || []).reduce((acc, item) => {
    const unitPrice = getItemPrice(item);
    const qty = toNumber(item.qty || 1);
    return acc + (unitPrice > 0 ? unitPrice : 0) * qty;
  }, 0);
  const shipFee = subtotal >= 5000 || subtotal === 0 ? 0 : 300;
  const total = subtotal + shipFee;
  return { subtotal, shipFee, total };
}

export function showToast(message, type = "success") {
  if (typeof document === "undefined") return;

  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  let icon = "✨";
  if (type === "success") icon = "✓";
  if (type === "error") icon = "✕";
  if (type === "info") icon = "ℹ";
  if (type === "cart") icon = "🛒";

  toast.innerHTML = `
    <span class="toast-icon" style="font-weight:bold; color:var(--orange);">${icon}</span>
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("fade-out");
    toast.addEventListener("animationend", () => {
      toast.remove();
      const leftOver = document.getElementById("toast-container");
      if (leftOver && leftOver.children.length === 0) {
        leftOver.remove();
      }
    });
  }, 2500);
}