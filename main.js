const galleryImages = [
  {
    src: "/houseOfCuisines.webp",
    alt: "House of Cuisines exterior and dining space",
    title: "Signature Ambience",
    copy: "A warm, polished setting that positions the brand as upscale and contemporary.",
  },
  {
    src: "/HOC.webp",
    alt: "House of Cuisines premium corner detail",
    title: "Premium Detailing",
    copy: "Deep tones, luxury textures, and a boutique hospitality mood.",
  },
  {
    src: "/HOCuisines.webp",
    alt: "House of Cuisines decor and setting",
    title: "Refined Interiors",
    copy: "An elegant composition built for date nights, families, and celebrations.",
  },
  {
    src: "/unnamed.webp",
    alt: "House of Cuisines restaurant visual",
    title: "Restaurant Presence",
    copy: "A branded visual asset used here to showcase the restaurant experience.",
  },
];

const menuItems = [
  {
    id: 1,
    name: "Chilli Mushroom (Dry)",
    category: "Starters",
    price: 310,
    image: "/HOCuisines.webp",
    description: "A publicly surfaced starter item from the menu overlay.",
    tag: "Vegetarian",
  },
  {
    id: 2,
    name: "Chilli Paneer (Dry)",
    category: "Starters",
    price: 320,
    image: "/houseOfCuisines.webp",
    description: "Another visible menu item from the listing-backed menu experience.",
    tag: "Vegetarian",
  },
  {
    id: 3,
    name: "Crispy Corn",
    category: "Starters",
    price: 260,
    image: "/unnamed.webp",
    description: "A crunchy crowd favorite shown in the public menu overlay.",
    tag: "Vegetarian",
  },
  {
    id: 4,
    name: "Chinese Veg Main Course Selection",
    category: "Chinese Veg Main Course",
    price: 420,
    image: "/HOC.webp",
    description: "Curated collection card inspired by the visible Chinese veg main course section.",
    tag: "Popular",
  },
  {
    id: 5,
    name: "Rice & Noodles Platter",
    category: "Rice & Noodles",
    price: 390,
    image: "/HOCuisines.webp",
    description: "Inspired by the public Rice & Noodles section shown in the menu categories.",
    tag: "Chef Pick",
  },
  {
    id: 6,
    name: "Non Veg Chinese Starter Board",
    category: "Non Veg Chinese Starter",
    price: 490,
    image: "/houseOfCuisines.webp",
    description: "Built around the visible non-veg Chinese starter section from the menu.",
    tag: "Hot",
  },
  {
    id: 7,
    name: "Signature Momos",
    category: "Non Veg Momos",
    price: 350,
    image: "/unnamed.webp",
    description: "A momo feature card reflecting the public non-veg momos section.",
    tag: "Best Seller",
  },
  {
    id: 8,
    name: "Velvet Veg Soup",
    category: "Veg Soup",
    price: 230,
    image: "/HOC.webp",
    description: "A luxurious soup card aligned with the visible veg soup category.",
    tag: "Comfort",
  },
  {
    id: 9,
    name: "Tandoori Starters Sampler",
    category: "Tandoori Starters",
    price: 540,
    image: "/HOCuisines.webp",
    description: "Inspired by the tandoori starters section visible in the public menu tabs.",
    tag: "Smoky",
  },
  {
    id: 10,
    name: "Indian Main Course Royale",
    category: "Indian Main Course",
    price: 580,
    image: "/houseOfCuisines.webp",
    description: "A luxurious mains presentation shaped by the visible Indian main course category.",
    tag: "Signature",
  },
  {
    id: 11,
    name: "Artisan Roti & Naan Basket",
    category: "Roti & Naan",
    price: 180,
    image: "/unnamed.webp",
    description: "Reflecting the roti and naan section shown in the menu.",
    tag: "Essential",
  },
  {
    id: 12,
    name: "Kashmiri Wazwan Experience",
    category: "Kashmiri Wazwan",
    price: 840,
    image: "/HOC.webp",
    description: "Built around the public Kashmiri Wazwan section surfaced in Google's menu viewer.",
    tag: "Heritage",
  },
  {
    id: 13,
    name: "Afghani Speciality Plate",
    category: "Afghani",
    price: 690,
    image: "/HOCuisines.webp",
    description: "A premium card based on the visible Afghani section in the menu categories.",
    tag: "Luxury",
  },
  {
    id: 14,
    name: "Dessert Tasting Flight",
    category: "Desserts",
    price: 290,
    image: "/houseOfCuisines.webp",
    description: "A dessert feature shaped by the public desserts section.",
    tag: "Sweet Finale",
  },
  {
    id: 15,
    name: "Drinks & Beverages Pairing",
    category: "Drinks & Beverages",
    price: 210,
    image: "/unnamed.webp",
    description: "Inspired by the visible beverages section for a complete premium ordering flow.",
    tag: "Refresh",
  },
  {
    id: 16,
    name: "Continental Pasta Atelier",
    category: "Continental Pasta",
    price: 470,
    image: "/HOC.webp",
    description: "A luxe pasta feature built from the Continental Pasta category.",
    tag: "Continental",
  },
];

const collectionData = [
  {
    title: "Luxury Starters",
    text: "High-impact appetisers for guests who want quick indulgence before the main event.",
  },
  {
    title: "Wazwan Heritage",
    text: "A dedicated premium lane inspired by the Kashmiri Wazwan section surfaced publicly.",
  },
  {
    title: "Continental Moments",
    text: "Pasta, burgers, sandwiches, wraps, pizzas, and desserts for a broader fine-casual audience.",
  },
];

const googleReviews = [
  {
    author: "Google Review",
    rating: 5,
    text: "Great place with great food. Perfect for family dining.",
  },
  {
    author: "Google Review",
    rating: 4,
    text: "Good food, friendly staff, and a slightly premium pricing feel.",
  },
  {
    author: "Google Review",
    rating: 3,
    text: "They mix chicken in mutton dishes like kabab and rista.",
  },
];

const allCategories = [
  "All",
  ...new Set(menuItems.map((item) => item.category)),
];

const state = {
  selectedCategory: "All",
  searchQuery: "",
  cart: [],
  currentSlide: 0,
};

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const menuGrid = document.querySelector("#menu-grid");
const filters = document.querySelector("#category-filters");
const searchInput = document.querySelector("#dish-search");
const cartDrawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const cartItemsEl = document.querySelector("#cart-items");
const cartCountEl = document.querySelector("#cart-count");
const subtotalEl = document.querySelector("#subtotal");
const taxesEl = document.querySelector("#taxes");
const totalEl = document.querySelector("#total");
const checkoutTotalEl = document.querySelector("#checkout-total");
const carouselTrack = document.querySelector("#carousel-track");
const carouselDots = document.querySelector("#carousel-dots");
const collectionGrid = document.querySelector("#collection-grid");
const toast = document.querySelector("#toast");
const checkoutModal = document.querySelector("#checkout-modal");
const checkoutForm = document.querySelector("#checkout-form");
const navToggle = document.querySelector("#nav-toggle");
const primaryNav = document.querySelector("#primary-nav");
const reviewsMarquee = document.querySelector("#reviews-marquee");
const successModal = document.querySelector("#success-modal");
const successSummary = document.querySelector("#success-summary");
const successOrderId = document.querySelector("#success-order-id");
const successEta = document.querySelector("#success-eta");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function getFilteredItems() {
  return menuItems.filter((item) => {
    const categoryMatch =
      state.selectedCategory === "All" || item.category === state.selectedCategory;
    const searchMatch = `${item.name} ${item.category} ${item.description}`
      .toLowerCase()
      .includes(state.searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });
}

function renderFilters() {
  filters.innerHTML = allCategories
    .map(
      (category) => `
        <button
          class="filter-chip ${state.selectedCategory === category ? "active" : ""}"
          type="button"
          data-category="${category}"
        >
          ${category}
        </button>
      `
    )
    .join("");
}

function renderMenu() {
  const items = getFilteredItems();

  menuGrid.innerHTML = items
    .map(
      (item) => `
        <article class="menu-card">
          <div class="menu-image-wrap">
            <img src="${item.image}" alt="${item.name}" />
            <span class="menu-tag">${item.tag}</span>
          </div>
          <div class="menu-card-body">
            <div class="menu-card-head">
              <div>
                <p class="menu-category">${item.category}</p>
                <h3>${item.name}</h3>
              </div>
              <strong>${currency.format(item.price)}</strong>
            </div>
            <p>${item.description}</p>
            <button class="button ghost wide add-btn" type="button" data-id="${item.id}">
              Add To Cart
            </button>
          </div>
        </article>
      `
    )
    .join("");

  if (!items.length) {
    menuGrid.innerHTML = `
      <article class="menu-empty glass">
        <h3>No dishes matched your search.</h3>
        <p>Try another category or search term.</p>
      </article>
    `;
  }
}

function renderCollections() {
  collectionGrid.innerHTML = collectionData
    .map(
      (collection) => `
        <article class="highlight-card">
          <h3>${collection.title}</h3>
          <p>${collection.text}</p>
        </article>
      `
    )
    .join("");
}

function renderReviews() {
  const stars = (count) => "★★★★★".slice(0, count).padEnd(5, "☆");
  const cards = [...googleReviews, ...googleReviews]
    .map(
      (review) => `
        <article class="review-card">
          <div class="review-top">
            <strong>${review.author}</strong>
            <span class="review-stars">${stars(review.rating)}</span>
          </div>
          <p class="review-text">"${review.text}"</p>
        </article>
      `
    )
    .join("");

  reviewsMarquee.innerHTML = cards;
  window.setTimeout(() => {
    reviewsMarquee.classList.remove("shimmer");
  }, 1500);
}

function renderGallery() {
  carouselTrack.innerHTML = galleryImages
    .map(
      (image, index) => `
        <article class="slide ${index === state.currentSlide ? "active" : ""}">
          <img src="${image.src}" alt="${image.alt}" />
          <div class="slide-copy">
            <p class="eyebrow">Gallery ${String(index + 1).padStart(2, "0")}</p>
            <h3>${image.title}</h3>
            <p>${image.copy}</p>
          </div>
        </article>
      `
    )
    .join("");

  carouselDots.innerHTML = galleryImages
    .map(
      (_, index) => `
        <button
          class="dot ${index === state.currentSlide ? "active" : ""}"
          type="button"
          data-slide="${index}"
          aria-label="Go to slide ${index + 1}"
        ></button>
      `
    )
    .join("");
}

function updateSlide(index) {
  const totalSlides = galleryImages.length;
  state.currentSlide = (index + totalSlides) % totalSlides;
  renderGallery();
}

function addToCart(id) {
  const item = menuItems.find((entry) => entry.id === id);
  if (!item) return;

  const existing = state.cart.find((entry) => entry.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...item, quantity: 1 });
  }

  renderCart();
  openCart();
  showToast(`${item.name} added to cart`);
}

function updateQuantity(id, delta) {
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
  }

  renderCart();
}

function cartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxes = Math.round(subtotal * 0.05);
  const delivery = state.cart.length ? 60 : 0;
  const total = subtotal + taxes + delivery;
  return { subtotal, taxes, total };
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = totalCount;

  if (!state.cart.length) {
    cartItemsEl.innerHTML = `
      <article class="empty-cart glass">
        <h3>Your cart is empty.</h3>
        <p>Select from the curated menu to begin your luxury order.</p>
      </article>
    `;
  } else {
    cartItemsEl.innerHTML = state.cart
      .map(
        (item) => `
          <article class="cart-item">
            <img src="${item.image}" alt="${item.name}" />
            <div class="cart-copy">
              <h3>${item.name}</h3>
              <p>${item.category}</p>
              <strong>${currency.format(item.price)}</strong>
            </div>
            <div class="qty-controls">
              <button type="button" data-qty="-1" data-id="${item.id}">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-qty="1" data-id="${item.id}">+</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  const { subtotal, taxes, total } = cartTotals();
  subtotalEl.textContent = currency.format(subtotal);
  taxesEl.textContent = currency.format(taxes);
  totalEl.textContent = currency.format(total);
  checkoutTotalEl.textContent = currency.format(total);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (!checkoutModal.open) {
    overlay.hidden = true;
  }
}

function openCheckout() {
  if (!state.cart.length) {
    showToast("Add dishes before proceeding to checkout");
    return;
  }

  checkoutModal.showModal();
  overlay.hidden = false;
  checkoutTotalEl.textContent = totalEl.textContent;
}

function closeCheckout() {
  if (checkoutModal.open) {
    checkoutModal.close();
  }
  if (!cartDrawer.classList.contains("open")) {
    overlay.hidden = true;
  }
}

function openSuccessModal(details) {
  successOrderId.textContent = details.orderId;
  successEta.textContent = details.eta;
  successSummary.textContent = details.summary;
  successModal.showModal();
  overlay.hidden = false;
}

function closeSuccessModal() {
  if (successModal.open) {
    successModal.close();
  }
  if (!cartDrawer.classList.contains("open") && !checkoutModal.open) {
    overlay.hidden = true;
  }
}

function initializeRevealObserver() {
  const sections = document.querySelectorAll(".reveal");
  if (!sections.length) return;

  // Reveal animation is progressive enhancement: content must remain visible
  // even if observer support is missing or delayed on some mobile browsers.
  document.body.classList.add("reveal-ready");

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  sections.forEach((section) => observer.observe(section));

  // Safety fallback for intermittent observer timing issues.
  window.setTimeout(() => {
    sections.forEach((section) => section.classList.add("is-visible"));
  }, 1400);
}

function toggleNav() {
  const isOpen = primaryNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

function closeNav() {
  primaryNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

function initializeEvents() {
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.selectedCategory = button.dataset.category;
    renderFilters();
    renderMenu();
  });

  searchInput.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    renderMenu();
  });

  menuGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".add-btn");
    if (!button) return;
    addToCart(Number(button.dataset.id));
  });

  cartItemsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-qty]");
    if (!button) return;
    updateQuantity(Number(button.dataset.id), Number(button.dataset.qty));
  });

  document.querySelector("#cart-toggle").addEventListener("click", openCart);
  document.querySelector("#close-cart").addEventListener("click", closeCart);
  document.querySelector("#drawer-checkout").addEventListener("click", openCheckout);
  document.querySelector("#checkout-trigger").addEventListener("click", openCheckout);
  document.querySelector("#close-checkout").addEventListener("click", closeCheckout);
  document.querySelector("#close-success").addEventListener("click", closeSuccessModal);
  document.querySelector("#success-done").addEventListener("click", closeSuccessModal);
  navToggle.addEventListener("click", toggleNav);
  primaryNav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      closeNav();
    }
  });

  overlay.addEventListener("click", () => {
    closeCart();
    closeCheckout();
    closeSuccessModal();
    closeNav();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      closeNav();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
      closeCart();
      closeCheckout();
      closeSuccessModal();
    }
  });

  document.querySelector("#prev-slide").addEventListener("click", () => {
    updateSlide(state.currentSlide - 1);
  });

  document.querySelector("#next-slide").addEventListener("click", () => {
    updateSlide(state.currentSlide + 1);
  });

  carouselDots.addEventListener("click", (event) => {
    const button = event.target.closest("[data-slide]");
    if (!button) return;
    updateSlide(Number(button.dataset.slide));
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(checkoutForm);
    const guestName = formData.get("name");
    const serviceType = formData.get("serviceType");
    const totalValue = totalEl.textContent;
    const minutes = serviceType === "pickup"
      ? Math.floor(14 + Math.random() * 9)
      : Math.floor(28 + Math.random() * 18);
    const eta =
      serviceType === "pickup"
        ? `Ready for pickup in ~${minutes} mins`
        : `Arriving in ~${minutes} mins`;
    const orderId = `HOC-${Math.floor(1000 + Math.random() * 9000)}`;
    const summary =
      serviceType === "pickup"
        ? `Thanks ${guestName || "Guest"}, your pickup order of ${totalValue} is confirmed.`
        : `Thanks ${guestName || "Guest"}, your delivery order of ${totalValue} is confirmed.`;

    state.cart = [];
    renderCart();
    closeCheckout();
    closeCart();
    checkoutForm.reset();
    openSuccessModal({ orderId, eta, summary });
    showToast("Payment successful");
  });
}

function init() {
  renderFilters();
  renderMenu();
  renderGallery();
  renderReviews();
  renderCollections();
  renderCart();
  initializeRevealObserver();
  initializeEvents();

  window.setInterval(() => {
    updateSlide(state.currentSlide + 1);
  }, 4200);
}

init();
