const products = [
  { name: "Fighter jet plane", category: "Other", price: "₹10", amount: 10, icon: "✈️" },
  { name: "Blackbird plane", category: "Other", price: "₹10–₹15", amount: 10, priceRange: true, icon: "🛩️" },
  { name: "Handmade bookmarks", category: "Other", price: "₹15–₹40", amount: 15, priceRange: true, icon: "🔖" },
  { name: "Customized gift boxes", category: "Gifts", price: "₹100–₹250", amount: 100, priceRange: true, icon: "🎁" },
  { name: "Birthday cards", category: "Cards", price: "₹30–₹100", amount: 30, priceRange: true, icon: "🎂" },
  { name: "Anniversary cards", category: "Cards", price: "₹30–₹100", amount: 30, priceRange: true, icon: "💌" },
  { name: "Wedding cards", category: "Cards", price: "₹30–₹100", amount: 30, priceRange: true, icon: "💍" },
  { name: "Customized gift boxes with chocolates", category: "Gifts", price: "₹100", amount: 100, icon: "🍫" },
  { name: "Customized keychains", category: "Other", price: "₹40–₹100", amount: 40, priceRange: true, icon: "🔑" },
  { name: "Personalized greeting cards", category: "Cards", price: "₹30–₹70", amount: 30, priceRange: true, icon: "💌" },
  { name: "Origami dragons", category: "Origami", price: "₹15", amount: 15, icon: "🐉" },
  { name: "Mini cardboard houses", category: "Other", price: "₹80–₹150", amount: 80, priceRange: true, icon: "🏠" },
  { name: "Paper birthday decorations", category: "Decorations", price: "₹50–₹120", amount: 50, priceRange: true, icon: "🎊" },
  { name: "Origami jumping frogs", category: "Origami", price: "₹15", amount: 15, icon: "🐸" },
  { name: "Paper butterflies", category: "Origami", price: "₹15", amount: 15, icon: "🦋" },
  { name: "Origami dinosaurs", category: "Origami", price: "₹15", amount: 15, icon: "🦖" },
  { name: "Paper airplanes", category: "Origami", price: "₹10", amount: 10, icon: "🛩️" },
  { name: "Origami boats", category: "Origami", price: "₹15", amount: 15, icon: "⛵" },
  { name: "Paper ninja stars (soft paper only)", category: "Origami", price: "₹15", amount: 15, icon: "⭐" },
  { name: "Origami foxes", category: "Origami", price: "₹15", amount: 15, icon: "🦊" },
  { name: "Paper penguins", category: "Origami", price: "₹15", amount: 15, icon: "🐧" },
  { name: "Origami elephants", category: "Origami", price: "₹15", amount: 15, icon: "🐘" },
  { name: "Modular origami cubes", category: "Origami", price: "₹15", amount: 15, icon: "🧊" },
  { name: "Paper surprise boxes", category: "Gifts", price: "₹15", amount: 15, icon: "🎁" },
  { name: "Mini explosion boxes", category: "Gifts", price: "₹40", amount: 40, icon: "💝" },
  { name: "Handmade friendship cards", category: "Cards", price: "₹15", amount: 15, icon: "🤝" },
  { name: "Paper heart boxes", category: "Gifts", price: "₹20", amount: 20, icon: "💝" },
  { name: "Origami flower baskets", category: "Gifts", price: "₹20", amount: 20, icon: "💐" },
  { name: "Personalized name decorations", category: "Decorations", price: "₹20", amount: 20, icon: "🔤" },
  { name: "Mini paper gift bags", category: "Gifts", price: "₹20", amount: 20, icon: "🛍️" },
  { name: "Paper photo albums", category: "Gifts", price: "₹20", amount: 20, icon: "📔" },
  { name: "Handmade message scrolls", category: "Gifts", price: "₹20", amount: 20, icon: "📜" },
  { name: "Paper treasure chests", category: "Gifts", price: "₹20", amount: 20, icon: "🗃️" },
  { name: "Minecraft-inspired pixel swords (decorative)", category: "Gaming", price: "₹20", amount: 20, icon: "🗡️" },
  { name: "Paper pixel animals", category: "Gaming", price: "₹20", amount: 20, icon: "🐾" },
  { name: "Block-style paper houses", category: "Gaming", price: "₹20", amount: 20, icon: "🏡" },
  { name: "Paper treasure maps", category: "Gaming", price: "₹20", amount: 20, icon: "🗺️" },
  { name: "Gaming-themed bookmarks", category: "Gaming", price: "₹20", amount: 20, icon: "🔖" },
  { name: "Pixel-art wall decorations", category: "Gaming", price: "₹20", amount: 20, icon: "🖼️" },
  { name: "Paper gaming trophies", category: "Gaming", price: "₹20", amount: 20, icon: "🏆" },
  { name: "Mini paper gaming controllers", category: "Gaming", price: "₹20", amount: 20, icon: "🎮" },
  { name: "Paper lanterns (LED lights only)", category: "Decorations", price: "₹30", amount: 30, icon: "🏮" },
  { name: "Origami wall hangings", category: "Decorations", price: "₹15", amount: 15, icon: "🪁" },
  { name: "Paper flower garlands", category: "Decorations", price: "₹15", amount: 15, icon: "🌼" },
  { name: "Hanging paper stars", category: "Decorations", price: "₹15", amount: 15, icon: "🌟" },
  { name: "Paper rainbows", category: "Decorations", price: "₹15", amount: 15, icon: "🌈" },
  { name: "3D paper butterflies", category: "Decorations", price: "₹15", amount: 15, icon: "🦋" },
  { name: "Paper desk organizers", category: "Decorations", price: "₹15", amount: 15, icon: "✏️" },
  { name: "Paper windmills", category: "Decorations", price: "₹15", amount: 15, icon: "🌬️" },
  { name: "Origami corner bookmarks", category: "School", price: "₹15", amount: 15, icon: "📖" },
  { name: "Handmade notebook covers", category: "School", price: "₹15", amount: 15, icon: "📓" },
  { name: "Paper pencil toppers", category: "School", price: "₹15", amount: 15, icon: "✏️" },
  { name: "Mini paper calendars", category: "School", price: "₹15", amount: 15, icon: "🗓️" },
  { name: "Personalized paper gift boxes", category: "Gifts", price: "₹15", amount: 15, icon: "🎁" },
  { name: "3D paper animals", category: "Other", price: "₹15", amount: 15, icon: "🐻" },
  { name: "Minecraft-inspired decorations", category: "Gaming", price: "₹15", amount: 15, icon: "🎮" },
  { name: "Paper flower bouquets", category: "Gifts", price: "₹15", amount: 15, icon: "💐" },
];

const cart = [];

const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartSubtotal = document.querySelector(".cart-subtotal");
const cartTotal = document.querySelector(".cart-total");
const deliveryCharge = document.querySelector(".delivery-charge");
const productGrid = document.querySelector("#product-grid");
const categoryFilter = document.querySelector("#category-filter");

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function renderCart() {
  cartCount.textContent = cart.length;
  const hasUnpricedItems = cart.some((item) => item.amount === null);
  const hasRangeItems = cart.some((item) => item.priceRange);
  const subtotal = cart.reduce((sum, item) => sum + (item.amount || 0), 0);
  const shipping = cart.length === 0 || cart.length > 5 ? 0 : 15;
  const total = subtotal + shipping;
  cartSubtotal.textContent = hasUnpricedItems
    ? "To confirm"
    : `${hasRangeItems ? "From " : ""}₹${subtotal}`;
  deliveryCharge.textContent = cart.length === 0 ? "—" : shipping === 0 ? "Free" : "₹15";
  cartTotal.textContent = hasUnpricedItems
    ? "To confirm"
    : `${hasRangeItems ? "From " : ""}₹${total}`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your bag is ready for something lovely.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item, index) => `
        <div class="cart-item">
          <div><p>${item.name}</p><span>${item.price}</span></div>
          <button type="button" data-remove="${index}" aria-label="Remove ${item.name}">Remove</button>
        </div>`
    )
    .join("");
}

function renderProducts() {
  const selectedCategory = categoryFilter.value;
  const visibleProducts = products
    .map((product, index) => ({ ...product, index }))
    .filter((product) => selectedCategory === "all" || product.category === selectedCategory);

  document.querySelector("#product-count").textContent =
    `${visibleProducts.length} ${visibleProducts.length === 1 ? "creation" : "creations"}`;

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image product-color-${product.index % 6}">
        <span class="tag">${product.category}</span>
        <div class="product-art" aria-hidden="true">${product.icon}</div>
        <button class="quick-add" type="button" data-product-index="${product.index}">
          ${product.amount === undefined ? "Ask to order" : "Add to bag"}
        </button>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>Handmade in Kolkata</p></div>
        <strong>${product.price}</strong>
      </div>
    </article>
  `).join("");
}

categoryFilter.addEventListener("change", renderProducts);

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-index]");
  if (!button) return;
  const product = products[Number(button.dataset.productIndex)];

  if (product.amount === undefined) {
    const idea = document.querySelector("#custom-form textarea");
    idea.value = `I'd like to order: ${product.name}. Please share the current price.`;
    customDialog.showModal();
    return;
  }

  cart.push(product);
  renderCart();
  openCart();
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.remove), 1);
  renderCart();
});

document.querySelector(".cart-button").addEventListener("click", openCart);
document.querySelector(".cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelector(".announcement-close").addEventListener("click", () => {
  document.querySelector(".announcement").remove();
});

const orderDialog = document.querySelector(".order-dialog");
const orderForm = document.querySelector("#order-form");
const orderStatus = orderForm.querySelector(".form-status");
const orderSummary = document.querySelector(".order-summary");
const orderSubmit = orderForm.querySelector(".order-submit");
const emailJsConfig = {
  serviceId: "service_z15okju",
  templateId: "template_sqskh0a",
  publicKey: "LSuo2bvx_p15atCfq",
};

document.querySelector(".checkout-button").addEventListener("click", () => {
  if (!cart.length) return;
  const summary = cart.map((item) => `${item.name} (${item.price})`).join("\n");
  const hasRangeItems = cart.some((item) => item.priceRange);
  const subtotal = cart.reduce((sum, item) => sum + (item.amount || 0), 0);
  const shipping = cart.length > 5 ? 0 : 15;
  const subtotalLabel = `${hasRangeItems ? "From " : ""}₹${subtotal}`;
  const shippingLabel = shipping === 0 ? "Free" : "₹15";
  const totalNote = cart.some((item) => item.priceRange)
    ? `Estimated product subtotal: ${subtotalLabel}.`
    : `Product subtotal: ${subtotalLabel}.`;
  orderSummary.textContent = `Order: ${summary}. ${totalNote} Delivery: ${shippingLabel}. Estimated total: ${cartTotal.textContent}. Your name, phone and pickup/delivery details will be emailed to the shop. Final product pricing for ranged items will be confirmed by the shop.`;
  orderStatus.textContent = "";
  closeCart();
  orderDialog.showModal();
});

document.querySelector(".order-dialog-close").addEventListener("click", () => orderDialog.close());

orderForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  orderStatus.textContent = "";

  if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
    orderStatus.textContent =
      "EmailJS is not set up yet. Create an EmailJS service and email template, then add their IDs and your public key in script.js.";
    return;
  }

  const orderText = cart
    .map((item) => `- ${item.name}: ${item.price}`)
    .join("\n");
  const orderCounts = new Map();
  for (const item of cart) {
    const key = `${item.name}\u0000${item.price}`;
    const current = orderCounts.get(key);
    if (current) {
      current.units += 1;
    } else {
      orderCounts.set(key, { name: item.name, price: item.price, units: 1 });
    }
  }
  const orderId = `KS-${Date.now()}`;
  const hasRangeItems = cart.some((item) => item.priceRange);
  const subtotal = cart.reduce((sum, item) => sum + (item.amount || 0), 0);
  const shipping = cart.length > 5 ? 0 : 15;
  const subtotalLabel = `${hasRangeItems ? "From " : ""}₹${subtotal}`;
  const totalLabel = `${hasRangeItems ? "From " : ""}₹${subtotal + shipping}`;
  const templateParams = {
    order_id: orderId,
    customer_name: orderForm.elements.customer_name.value.trim(),
    customer_phone: orderForm.elements.customer_phone.value.trim(),
    email: "debdyutcopil1@gmail.com",
    orders: [...orderCounts.values()],
    cost: {
      shipping: shipping === 0 ? "Free" : "₹15",
      tax: "₹0",
      total: totalLabel,
    },
    order_items: orderText,
    item_count: cart.length,
    product_subtotal: subtotalLabel,
    delivery_charge: shipping === 0 ? "Free" : "₹15",
    order_total: totalLabel,
    order_notes: orderForm.elements.order_notes.value.trim(),
  };

  orderSubmit.disabled = true;
  orderSubmit.textContent = "Sending order…";
  orderStatus.textContent = "";
  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: emailJsConfig.serviceId,
        template_id: emailJsConfig.templateId,
        user_id: emailJsConfig.publicKey,
        template_params: templateParams,
      }),
    });
    const responseText = await response.text();
    if (!response.ok) {
      throw new Error(responseText || "EmailJS could not send the order.");
    }

    orderForm.reset();
    cart.length = 0;
    renderCart();
    orderDialog.close();
    alert("Order request sent! The shop will contact you to confirm the details.");
  } catch (error) {
    orderStatus.textContent = error instanceof TypeError && error.message === "Failed to fetch"
      ? "Could not connect to EmailJS. Please check your connection and try again."
      : error instanceof Error
        ? `EmailJS couldn't send this order: ${error.message}`
        : "EmailJS couldn't send this order. Please try again.";
    console.error("EmailJS order email failed:", error);
  } finally {
    orderSubmit.disabled = false;
    orderSubmit.textContent = "Confirm and email order";
  }
});

const customDialog = document.querySelector(".custom-dialog");
document.querySelector("#custom-button").addEventListener("click", () => customDialog.showModal());
document.querySelector(".dialog-close").addEventListener("click", () => customDialog.close());

document.querySelector("#custom-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const giftType = form.elements["gift-type"].value;
  alert(`Thanks! Your ${giftType.toLowerCase()} request has been noted. We’ll help you turn it into something lovely.`);
  form.reset();
  customDialog.close();
});

document.querySelector("#newsletter").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  alert(`You’re on the list! We’ll send the good stuff to ${input.value}.`);
  input.value = "";
});

renderCart();
renderProducts();
document.querySelector("#year").textContent = new Date().getFullYear();
