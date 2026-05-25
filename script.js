const games = [
  {
    id: 1,
    title: "Neon Rift Racers",
    genre: "Racing",
    price: 899,
    oldPrice: 1499,
    rating: 4.7,
    release: "2026",
    colorA: "#2dd4bf",
    colorB: "#8b5cf6",
    colorC: "#f59e0b",
    description: "A fast arcade racing game with night city tracks, boost gates, and split-second rival battles.",
    tags: ["Multiplayer", "Controller", "Fast-paced"]
  },
  {
    id: 2,
    title: "Shadow Keepers",
    genre: "RPG",
    price: 1299,
    oldPrice: 1999,
    rating: 4.9,
    release: "2025",
    colorA: "#111827",
    colorB: "#ef4444",
    colorC: "#f8fafc",
    description: "A dark fantasy role-playing adventure where every quest changes the future of a cursed kingdom.",
    tags: ["Story-rich", "Single player", "Open world"]
  },
  {
    id: 3,
    title: "Orbit Salvage",
    genre: "Sci-Fi",
    price: 749,
    oldPrice: 999,
    rating: 4.5,
    release: "2026",
    colorA: "#0f172a",
    colorB: "#38bdf8",
    colorC: "#a3e635",
    description: "Explore abandoned stations, recover rare parts, and upgrade your ship across a dangerous solar frontier.",
    tags: ["Exploration", "Crafting", "Space"]
  },
  {
    id: 4,
    title: "Castle Clash Tactics",
    genre: "Strategy",
    price: 599,
    oldPrice: 1199,
    rating: 4.6,
    release: "2024",
    colorA: "#1f2937",
    colorB: "#f97316",
    colorC: "#22c55e",
    description: "Command squads, build defenses, and outsmart rival lords in compact turn-based battles.",
    tags: ["Turn-based", "Offline", "Tactical"]
  },
  {
    id: 5,
    title: "Street Pulse FC",
    genre: "Sports",
    price: 1599,
    oldPrice: 1599,
    rating: 4.3,
    release: "2026",
    colorA: "#064e3b",
    colorB: "#facc15",
    colorC: "#f8fafc",
    description: "A street football game with quick matches, skill moves, tournaments, and custom teams.",
    tags: ["Sports", "Local co-op", "Quick play"]
  },
  {
    id: 6,
    title: "Mystic Market",
    genre: "Simulation",
    price: 499,
    oldPrice: 799,
    rating: 4.4,
    release: "2025",
    colorA: "#312e81",
    colorB: "#f472b6",
    colorC: "#fef3c7",
    description: "Run a magical item shop, serve unusual customers, and craft rare goods from enchanted materials.",
    tags: ["Casual", "Management", "Relaxing"]
  },
  {
    id: 7,
    title: "Rogue Circuit",
    genre: "Action",
    price: 999,
    oldPrice: 1799,
    rating: 4.8,
    release: "2025",
    colorA: "#18181b",
    colorB: "#06b6d4",
    colorC: "#fb7185",
    description: "Fight through shifting cyber arenas with responsive combat, upgrades, and high replay value.",
    tags: ["Roguelike", "Action", "Difficult"]
  },
  {
    id: 8,
    title: "Island Chef Quest",
    genre: "Adventure",
    price: 699,
    oldPrice: 699,
    rating: 4.2,
    release: "2024",
    colorA: "#0f766e",
    colorB: "#fbbf24",
    colorC: "#fb923c",
    description: "Travel between islands, discover recipes, meet villagers, and cook your way through a sunny adventure.",
    tags: ["Adventure", "Cooking", "Family friendly"]
  }
];

const state = {
  search: "",
  genre: "All",
  price: "all",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("gd-cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("gd-wishlist") || "[]")
};

const gameGrid = document.getElementById("gameGrid");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const emptyState = document.getElementById("emptyState");
const cartDrawer = document.getElementById("cartDrawer");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const dealRow = document.getElementById("dealRow");
const wishlistList = document.getElementById("wishlistList");
const wishlistText = document.getElementById("wishlistText");
const gameModal = document.getElementById("gameModal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");
const checkoutButton = document.getElementById("checkoutButton");
const toast = document.getElementById("toast");

function money(value) {
  return `Rs.${value.toLocaleString("en-IN")}`;
}

function discount(game) {
  if (game.oldPrice <= game.price) {
    return 0;
  }
  return Math.round(((game.oldPrice - game.price) / game.oldPrice) * 100);
}

function coverSvg(game, tall = false) {
  const height = tall ? 560 : 320;
  return `
    <svg viewBox="0 0 420 ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${game.title} cover art">
      <rect width="420" height="${height}" fill="${game.colorA}"/>
      <circle cx="330" cy="72" r="58" fill="${game.colorB}" opacity="0.92"/>
      <path d="M0 ${height * 0.65} C95 ${height * 0.5} 168 ${height * 0.7} 254 ${height * 0.48} C326 ${height * 0.3} 365 ${height * 0.36} 420 ${height * 0.25} V${height} H0 Z" fill="${game.colorB}" opacity="0.82"/>
      <path d="M0 ${height * 0.78} C88 ${height * 0.68} 166 ${height * 0.8} 246 ${height * 0.65} C317 ${height * 0.52} 365 ${height * 0.57} 420 ${height * 0.45} V${height} H0 Z" fill="${game.colorC}" opacity="0.9"/>
      <rect x="62" y="${height * 0.28}" width="180" height="94" rx="8" fill="#f8fafc" opacity="0.86"/>
      <rect x="86" y="${height * 0.34}" width="122" height="16" fill="#10151c" opacity="0.82"/>
      <rect x="86" y="${height * 0.4}" width="78" height="14" fill="#10151c" opacity="0.65"/>
      <path d="M116 ${height * 0.2} L152 ${height * 0.13} L188 ${height * 0.2} Z" fill="#f8fafc" opacity="0.72"/>
    </svg>
  `;
}

function filteredGames() {
  let result = games.filter((game) => {
    const searchText = `${game.title} ${game.genre} ${game.tags.join(" ")}`.toLowerCase();
    const matchesSearch = searchText.includes(state.search.toLowerCase());
    const matchesGenre = state.genre === "All" || game.genre === state.genre;
    const matchesPrice =
      state.price === "all" ||
      (state.price === "under1000" && game.price < 1000) ||
      (state.price === "sale" && discount(game) > 0);

    return matchesSearch && matchesGenre && matchesPrice;
  });

  if (state.sort === "priceLow") {
    result = result.sort((a, b) => a.price - b.price);
  }

  if (state.sort === "priceHigh") {
    result = result.sort((a, b) => b.price - a.price);
  }

  if (state.sort === "rating") {
    result = result.sort((a, b) => b.rating - a.rating);
  }

  return result;
}

function renderGenres() {
  const genres = ["All", ...new Set(games.map((game) => game.genre))];
  genreFilters.innerHTML = genres
    .map((genre) => `<button class="chip ${genre === state.genre ? "active" : ""}" type="button" data-genre="${genre}">${genre}</button>`)
    .join("");
}

function renderGames() {
  const list = filteredGames();
  gameGrid.innerHTML = list
    .map((game) => {
      const off = discount(game);
      const wished = state.wishlist.includes(game.id);
      return `
        <article class="game-card">
          <div class="cover">
            <div class="cover-visual">${coverSvg(game)}</div>
            ${off ? `<span class="discount-badge">-${off}%</span>` : ""}
          </div>
          <div class="card-body">
            <div class="meta-row">
              <span>${game.genre}</span>
              <span class="rating">${game.rating}/5</span>
            </div>
            <h3>${game.title}</h3>
            <div class="price-row">
              <span class="old-price">${game.oldPrice > game.price ? money(game.oldPrice) : ""}</span>
              <span class="new-price">${money(game.price)}</span>
            </div>
            <div class="card-actions">
              <button class="add-button" type="button" data-add="${game.id}">Add to Cart</button>
              <button class="details-button" type="button" data-detail="${game.id}" aria-label="View ${game.title} details">i</button>
              <button class="wishlist-button ${wished ? "active" : ""}" type="button" data-wish="${game.id}" aria-label="Toggle ${game.title} wishlist">+</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  emptyState.style.display = list.length ? "none" : "block";
}

function renderDeals() {
  const deals = games
    .filter((game) => discount(game) > 0)
    .sort((a, b) => discount(b) - discount(a))
    .slice(0, 3);

  dealRow.innerHTML = deals
    .map((game) => `
      <article class="deal-card">
        <div class="deal-thumb">${coverSvg(game)}</div>
        <div>
          <h3>${game.title}</h3>
          <p>${discount(game)}% off this weekend</p>
          <strong>${money(game.price)}</strong>
        </div>
      </article>
    `)
    .join("");
}

function saveState() {
  localStorage.setItem("gd-cart", JSON.stringify(state.cart));
  localStorage.setItem("gd-wishlist", JSON.stringify(state.wishlist));
}

function cartLines() {
  return state.cart
    .map((id) => games.find((game) => game.id === id))
    .filter(Boolean);
}

function renderCart() {
  const lines = cartLines();
  cartCount.textContent = lines.length;

  if (!lines.length) {
    cartItems.innerHTML = `<p class="empty-state" style="display:block;">Your cart is empty. Add a game from the store.</p>`;
  } else {
    cartItems.innerHTML = lines
      .map((game) => `
        <div class="cart-line">
          <div>
            <h3>${game.title}</h3>
            <p>${game.genre} - ${money(game.price)}</p>
          </div>
          <button class="remove-button" type="button" data-remove="${game.id}">Remove</button>
        </div>
      `)
      .join("");
  }

  const subtotal = lines.reduce((sum, game) => sum + game.price, 0);
  const fee = lines.length ? 49 : 0;
  cartSubtotal.textContent = money(subtotal);
  cartTotal.textContent = money(subtotal + fee);
}

function renderWishlist() {
  const wishedGames = state.wishlist
    .map((id) => games.find((game) => game.id === id))
    .filter(Boolean);

  wishlistText.textContent = wishedGames.length
    ? "Saved games appear here so you can buy them later."
    : "Add games to your wishlist to track them here.";

  wishlistList.innerHTML = wishedGames
    .map((game) => `<span class="wishlist-pill">${game.title}</span>`)
    .join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function addToCart(id) {
  state.cart.push(id);
  saveState();
  renderCart();
  showToast("Added to cart");
}

function removeFromCart(id) {
  const index = state.cart.indexOf(id);
  if (index >= 0) {
    state.cart.splice(index, 1);
    saveState();
    renderCart();
  }
}

function toggleWishlist(id) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter((gameId) => gameId !== id);
    showToast("Removed from wishlist");
  } else {
    state.wishlist.push(id);
    showToast("Added to wishlist");
  }

  saveState();
  renderGames();
  renderWishlist();
}

function openDetails(id) {
  const game = games.find((item) => item.id === id);
  if (!game) {
    return;
  }

  modalContent.innerHTML = `
    <div class="detail-layout">
      <div class="detail-cover">${coverSvg(game, true)}</div>
      <div class="detail-content">
        <p class="eyebrow">${game.genre} - ${game.release}</p>
        <h2>${game.title}</h2>
        <p>${game.description}</p>
        <div class="tag-list">
          ${game.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <div class="price-row">
          <span class="old-price">${game.oldPrice > game.price ? money(game.oldPrice) : ""}</span>
          <span class="new-price">${money(game.price)}</span>
        </div>
        <button class="add-button" type="button" data-add="${game.id}">Add to Cart</button>
      </div>
    </div>
  `;
  gameModal.classList.add("open");
  gameModal.setAttribute("aria-hidden", "false");
}

function closeDetails() {
  gameModal.classList.remove("open");
  gameModal.setAttribute("aria-hidden", "true");
}

function refresh() {
  renderGenres();
  renderGames();
  renderDeals();
  renderCart();
  renderWishlist();
}

genreFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-genre]");
  if (!button) {
    return;
  }
  state.genre = button.dataset.genre;
  renderGenres();
  renderGames();
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const detailButton = event.target.closest("[data-detail]");
  const wishButton = event.target.closest("[data-wish]");
  const removeButton = event.target.closest("[data-remove]");
  const priceButton = event.target.closest("[data-price]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (detailButton) {
    openDetails(Number(detailButton.dataset.detail));
  }

  if (wishButton) {
    toggleWishlist(Number(wishButton.dataset.wish));
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }

  if (priceButton) {
    state.price = priceButton.dataset.price;
    document.querySelectorAll("[data-price]").forEach((button) => {
      button.classList.toggle("active", button.dataset.price === state.price);
    });
    renderGames();
  }
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  renderGames();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderGames();
});

openCart.addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

closeCart.addEventListener("click", () => {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
});

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
});

closeModal.addEventListener("click", closeDetails);

gameModal.addEventListener("click", (event) => {
  if (event.target === gameModal) {
    closeDetails();
  }
});

checkoutButton.addEventListener("click", () => {
  if (!state.cart.length) {
    showToast("Your cart is empty");
    return;
  }

  state.cart = [];
  saveState();
  renderCart();
  showToast("Purchase simulated successfully");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDetails();
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }
});

refresh();
