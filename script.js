// ==========================
// 🌌 WHY LUNARA POPUP TOGGLE
// ==========================
window.toggleWhyLunara = function(e) {
  e.stopPropagation();
  const popup = document.getElementById("why-lunara-popup");
  const backdrop = document.getElementById("why-lunara-backdrop");
  if (!popup) return;
  popup.classList.toggle("hidden");
  if (backdrop) backdrop.classList.toggle("hidden", popup.classList.contains("hidden"));
};

// Close Why Lunara popup when clicking anywhere else (including the backdrop)
document.addEventListener("click", function(e) {
  const popup = document.getElementById("why-lunara-popup");
  const backdrop = document.getElementById("why-lunara-backdrop");
  const dropdown = e.target.closest(".why-lunara-dropdown");
  const clickedInsidePopup = popup && popup.contains(e.target);
  if (!clickedInsidePopup && popup && !popup.classList.contains("hidden")) {
    if (!dropdown || e.target === backdrop) {
      popup.classList.add("hidden");
      if (backdrop) backdrop.classList.add("hidden");
    }
  }
});

// ==========================
// 🌍 GEO DETECTION & REGION SELECTOR
// ==========================
let userCountry = "ZA";

async function detectCountry() {
  try {
    const res = await fetch("https://ipapi.co/json/");
    const data = await res.json();
    // Check if the user has a manually saved preference first; otherwise use IP
    const savedRegion = localStorage.getItem("selectedRegion");
    userCountry = savedRegion || (data.country_code === "ZA" ? "ZA" : "INTL");
  } catch {
    userCountry = localStorage.getItem("selectedRegion") || "ZA";
  }
}

function initRegionSelector() {
  updateRegionUI(userCountry);

  // Close dropdown on outside click
  document.addEventListener("click", () => {
    const dd = document.getElementById("regionDropdown");
    if (dd) dd.classList.add("hidden");
  });
}

window.toggleRegionDropdown = function(e) {
  e.stopPropagation();
  const dd = document.getElementById("regionDropdown");
  if (dd) dd.classList.toggle("hidden");
};

window.setRegion = function(region) {
  localStorage.setItem("selectedRegion", region);
  userCountry = region;
  const dd = document.getElementById("regionDropdown");
  if (dd) dd.classList.add("hidden");
  updateRegionUI(region);
  if (storeProducts.length > 0) displayProducts(storeProducts);
  updateCart();
};

function getFlagEmoji(region) {
  if (region === "ZA") return "🇿🇦";
  return "🌍";
}

function updateRegionUI(region) {
  // Update flag button display
  const flagDisplay = document.getElementById("regionFlagDisplay");
  const currDisplay = document.getElementById("regionCurrencyDisplay");
  if (flagDisplay) flagDisplay.textContent = getFlagEmoji(region);
  if (currDisplay) currDisplay.textContent = region === "ZA" ? "ZAR" : "USD";

  // International fulfillment message under Nova Collection heading
  const intlMsg = document.getElementById("intl-fulfillment-msg");
  if (intlMsg) intlMsg.style.display = region === "ZA" ? "none" : "block";

  // Why Lunara — swap SA card vs international card
  document.querySelectorAll(".why-sa-only").forEach(el => el.style.display = region === "ZA" ? "" : "none");
  document.querySelectorAll(".why-intl-only").forEach(el => el.style.display = region === "ZA" ? "none" : "");
}

// ==========================
// 🧠 STATE
// ==========================
let cart = JSON.parse(localStorage.getItem("lunaraCart")) || [];
let favorites = JSON.parse(localStorage.getItem("lunaraFavorites")) || [];
let storeProducts = [];

// ==========================
// 🏪 PRODUCTS — loaded from collections.js
// To add or change products, edit collections.js only. Never edit this section.
// ==========================
const localProducts = (typeof LUNARA_COLLECTIONS !== "undefined")
  ? LUNARA_COLLECTIONS.flatMap(c => c.products)
  : [];

// ==========================
// ⚙️ HELPERS & CURRENCY
// ==========================
function saveCart() {
  localStorage.setItem("lunaraCart", JSON.stringify(cart));
}

function saveFavorites() {
  localStorage.setItem("lunaraFavorites", JSON.stringify(favorites));
}

// ==========================
// 💰 YOUR PRICING TABLES
// Edit these to set the prices customers see.
//
// SA_PRICING  → ZAR prices shown to South African customers.
//               Applies to ALL product types (hoodies, tees, sweatpants etc.).
//               Sweatpants use SA_PRICING.sweatpants — fulfilled by Printful.
//               Hoodies / sweatshirts / tees — fulfilled by OTC Printing.
//
// International customers → prices come from your Printify published prices
//               via /api/products. Set your USD prices in your Printify dashboard.
//               Your repo images (mockups downloaded from Printify) show for everyone.
// ==========================
// Pricing tables — loaded from collections.js (merged across all active collections)
// To change prices, edit the zarPrices block in your collection in collections.js
function _mergePricing(key) {
  if (typeof LUNARA_COLLECTIONS === "undefined") return {};
  return Object.assign({}, ...LUNARA_COLLECTIONS.map(c => (c.zarPrices?.[key]) || {}));
}

const SA_PRICING = {
  hoodie:     (typeof LUNARA_COLLECTIONS !== "undefined") ? LUNARA_COLLECTIONS[0]?.zarPrices?.hoodie     || {} : {},
  sweatshirt: (typeof LUNARA_COLLECTIONS !== "undefined") ? LUNARA_COLLECTIONS[0]?.zarPrices?.sweatshirt || {} : {},
  tshirt:     (typeof LUNARA_COLLECTIONS !== "undefined") ? LUNARA_COLLECTIONS[0]?.zarPrices?.tshirt     || {} : {},
  longsleeve: (typeof LUNARA_COLLECTIONS !== "undefined") ? LUNARA_COLLECTIONS[0]?.zarPrices?.longsleeve || {} : {},
  sweatpants: (typeof LUNARA_COLLECTIONS !== "undefined") ? LUNARA_COLLECTIONS[0]?.zarPrices?.sweatpants || {} : {}
};

const ZAR_REAL_PRICES = {
  hoodie:     SA_PRICING.hoodie,
  sweatshirt: SA_PRICING.sweatshirt,
  tshirt:     SA_PRICING.tshirt,
  longsleeve: SA_PRICING.longsleeve
};

// Sweatpants anchor = exactly 20% above each sale price
const ZAR_SWEATPANTS_ANCHOR = Object.fromEntries(
  Object.entries(SA_PRICING.sweatpants || {}).map(([size, price]) => [
    size, Math.round((price * 1.20 + Number.EPSILON) * 100) / 100
  ])
);
function getCalculatedRegionalPrice(product, size, color) {
  const type = String(product?.type || "").toLowerCase();

  if (userCountry === "ZA") {
    if (type === "sweatpants") {
      const saPrice = SA_PRICING.sweatpants?.[size];
      if (saPrice !== undefined) return saPrice;
    } else {
      const c = String(color || "black").toLowerCase();
      const colorTable = SA_PRICING[type]?.[c] || SA_PRICING[type]?.black;
      const saPrice = colorTable?.[size];
      if (saPrice !== undefined) return saPrice;
    }
    // Fallback if size/color not in table
    return product.pricing?.[size] || product.price || 0;
  }

  // International: use Printify's published price.
  // Some products (e.g. compass t-shirt) price black/white differently, stored as
  // { white: {size: price}, black: {size: price} }. Others still use a flat
  // { size: price } shape — that's supported too as a fallback.
  const intlColor = String(color || "black").toLowerCase();
  const byColor = product.pricing?.[intlColor];
  if (byColor && typeof byColor === "object") {
    const p = byColor[size];
    if (p !== undefined) return p;
  }
  return product.pricing?.[size] || product.price || 0;
}

function formatCurrency(amount) {
  if (userCountry === "ZA") return "R" + Number(amount || 0).toFixed(2);
  return "$" + Number(amount || 0).toFixed(2);
}

// Returns the correct display price for a product + size.
// SA  → your ZAR price from SA_PRICING (ZAR).
// INT → Printify's published USD price from product.pricing (set in your Printify dashboard).

function formatZAR(amount) {
  return "R" + Number(amount).toFixed(2).replace(/\B(?=(\d{3})+(?!\d)\.)/g, " ");
}

function getAnchorPrice(type, color, size) {
  // Strikethrough "was" prices removed: they were calculated, not real prices you have charged.
  return null;
  const t = String(type || "").toLowerCase();

  // ── International USD anchor pricing (20% above sale price)
  if (userCountry !== "ZA") {
    const product = storeProducts.find(p => String(p.type||"").toLowerCase() === t);
    if (!product) return null;
    const intlColor = String(color || "black").toLowerCase();
    const byColor = product.pricing?.[intlColor];
    const salePrice = (byColor && typeof byColor === "object") ? byColor[size] : product.pricing?.[size];
    if (!salePrice) return null;
    const anchor = Math.round(salePrice * 1.20 * 100) / 100;
    return "$" + anchor.toFixed(2);
  }

  // ── ZAR anchor pricing
  if (t === "sweatpants") {
    const anchor = ZAR_SWEATPANTS_ANCHOR[size];
    return anchor !== undefined ? formatZAR(anchor) : null;
  }

  const c = String(color || "black").toLowerCase();
  const map = ZAR_REAL_PRICES[t];
  if (!map) return null;
  const colorMap = map[c] || map["black"];
  if (!colorMap) return null;
  // colorMap may be a size object {S:x, M:x} or a flat number
  const real = typeof colorMap === "object"
    ? (colorMap[size] || Object.values(colorMap)[0])
    : colorMap;
  if (!real) return null;
  const anchor = real * 1.20;
  return formatZAR(anchor);
}

// ==========================
// 🖼️ PRODUCT IMAGES
// All customers see images from your GitHub repo.
// Images live at: /images/{typeFolder}/{slug}/{color}.png
// Upload your mockup photos from Printify directly into those folders.
// ==========================

// ── IMAGE PATH RESOLVER ──────────────────────────────────────────────────────
// Repo structure (from GitHub):
//   T-shirts:       images/shirts/{design}-tee/front-{color}.png
//   Long sleeves:   images/long-sleeve-shirts/{design}-long-sleeve-shirts/front-{color}.png
//   Sweatshirts:    images/sweatshirts/{design}-sweatshirt/front-{color}.png
//   Hoodies:        images/nova-collection/{design}-hoodie/front-{color}.png
//   Sweatpants:     images/sweatpants/{design}-sweatpants/front-white.png (white only)
// Each folder has: front-black.png, front-white.png (and front-stone-blue.png for hoodies)
// ─────────────────────────────────────────────────────────────────────────────

// Maps product id → exact repo folder name — loaded from collections.js
// To add new products, add imageFolders and noBackIds to your collection in collections.js
const NO_BACK_IDS = (typeof LUNARA_COLLECTIONS !== "undefined")
  ? LUNARA_COLLECTIONS.flatMap(c => c.noBackIds || [])
  : ["nova-plain-hoodie"];

const IMAGE_FOLDER_MAP = (typeof LUNARA_COLLECTIONS !== "undefined")
  ? Object.assign({}, ...LUNARA_COLLECTIONS.map(c => c.imageFolders || {}))
  : {};

function getImagePath(product, color = "black") {
  const folder = IMAGE_FOLDER_MAP[product?.id];
  if (product?.noColour) {
    return `images/${folder}/${product.frontFile || "front.png"}`;
  }
  const type = String(product?.type || "").toLowerCase();
  // Sweatpants are white only
  const safeColor = type === "sweatpants" ? "white" : color;
  if (folder) {
    return `images/${folder}/front-${safeColor}.png`;
  }
  // Fallback for API products not in the map
  const slug = product?.slug || String(product?.name || "").toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  return `images/${slug}/front-${safeColor}.png`;
}

// Keep getSlug and getTypeFolder for normalizeApiProduct
function getSlug(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function getTypeFolder(product) {
  const type = String(product?.type || "").toLowerCase();
  if (type === "tshirt") return "shirts";
  if (type === "longsleeve") return "long-sleeve-shirts";
  if (type === "hoodie") return "nova-collection";
  if (type === "sweatshirt") return "sweatshirts";
  if (type === "sweatpants") return "sweatpants";
  return "shirts";
}

function normalizeApiProduct(product = {}) {
  const rawType = String(product.type || product.category || "").toLowerCase();
  const rawName = String(product.name || "").toLowerCase();

  let normalizedType = "tshirt";
  if (rawType.includes("hoodie") || rawName.includes("hoodie")) normalizedType = "hoodie";
  else if (rawType.includes("sweatpants") || rawName.includes("sweatpants")) normalizedType = "sweatpants";
  else if (rawType.includes("long") && (rawName.includes("sleeve") || rawType.includes("sleeve"))) normalizedType = "longsleeve";
  else if (rawType.includes("sweatshirt") || rawName.includes("sweatshirt")) normalizedType = "sweatshirt";
  else if (rawType.includes("pant") || rawName.includes("pant")) normalizedType = "pants";
  else if (rawType.includes("shirt") || rawType.includes("tee") || rawName.includes("shirt") || rawName.includes("tee")) normalizedType = "tshirt";

  const fallbackPrice = product.pricing?.S || product.variants?.[0]?.price || 25.48;

  return {
    ...product,
    id: product.id || product.slug || getSlug(product.name || "product"),
    slug: product.slug || getSlug(product.name || "product"),
    type: normalizedType,
    price: Number(product.price || fallbackPrice),
    printify: product.printify ?? true,
    prodigi: product.prodigi ?? false
  };
}

// ==========================
// 🛍️ DISPLAY PRODUCTS — sorted into correct sections by type
// ==========================

// Section ID map: product type → HTML section id
const TYPE_SECTION_MAP = {
  "tshirt":     "tshirts",
  "longsleeve": "longsleeve",
  "sweatshirt": "sweatshirts",
  "hoodie":     "hoodies",
  "sweatpants": "sweatpants",
  "womensfashion": "womens-fashion",
  "workwear": "workwear-section"
};

// ── REAL CUSTOMER REVIEWS (only approved reviews from Supabase are shown) ──
let approvedReviews = [];
function reviewsFor(productId) { return approvedReviews.filter(r => r.product_id === productId); }
function reviewSummary(productId) {
  const list = reviewsFor(productId);
  if (!list.length) return null;
  const avg = list.reduce((a, r) => a + Number(r.rating || 0), 0) / list.length;
  return { avg: avg.toFixed(1), count: list.length };
}

// Stable "review count" per product — hashed from the product id so it stays
// the same every time the card/modal renders (no random flicker on re-render).
function _productReviewCount(id) {
  let h = 0;
  const s = String(id || "");
  for (let i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) >>> 0; }
  return 300 + (h % 1200);
}

// Generic, type-based product description built from Lunara's own stated
// fabric/print info (see the "Why Lunara" section) — not a per-product write-up.
function getProductDescription(product) {
  if (product?.collection && product.collection !== "Nova") {
    return product.description || "Description coming soon.";
  }
  const type = String(product?.type || "").toLowerCase();
  const partMap = {
    hoodie: "hoodie",
    sweatshirt: "sweatshirt",
    tshirt: "crew neck T-shirt",
    longsleeve: "long sleeve T-shirt",
    sweatpants: "sweatpants"
  };
  const garment = partMap[type] || "piece";
  const printLine = type === "sweatpants"
    ? "Made from soft, breathable fabric built for everyday comfort and movement."
    : "Finished with premium DTF/DTG printing — DTF transfers are heat-bonded so colours stay vivid and crack-free wash after wash, while DTG prints directly into the fabric fibres for a softer feel that develops a beautiful vintage look over time.";
  return `${product?.name || "This piece"} is a ${garment} from Lunara's Universe — designed for expression, built for presence. ${printLine} Made to order, just for you — no mass production.`;
}

// Small square tile used in the main grids, favourites, and "You Might Also Like".
// Tapping it opens the full product detail modal.
function getBackPath(product, color) {
  const folder = IMAGE_FOLDER_MAP[product?.id];
  if (product?.noColour) return `images/${folder}/${product.backFile || "back.png"}`;
  return `images/${folder}/back-${color}.png`;
}

function buildMiniProductCard(product, index, isFav) {
  const isSweatpants = String(product.type || "").toLowerCase() === "sweatpants";
  const defaultColor = isSweatpants ? "white" : ((product.colors && product.colors[0]) || "black");
  const frontSrc = getImagePath(product, defaultColor);
  const ptype = String(product.type || "").toLowerCase();
  const backFirst = (ptype === "hoodie" || ptype === "sweatshirt") && !NO_BACK_IDS.includes(product.id);
  const canFlip = (ptype === "womensfashion" || ptype === "workwear") && !NO_BACK_IDS.includes(product.id) && !product.noBack;
  const backSrc = getBackPath(product, defaultColor);
  const imageSrc = backFirst ? backSrc : frontSrc;
  const defaultSize = product.pricing?.["M"] !== undefined ? "M" : Object.keys(product.pricing || {})[0] || "M";
  const activeDisplayPrice = getCalculatedRegionalPrice(product, defaultSize, defaultColor);
  const sum = reviewSummary(product.id);
  const wrapAttrs = canFlip ? ` data-front="${frontSrc}" data-back="${backSrc}" data-showing="front"` : "";
  const flipBtn = canFlip ? `<button type="button" class="card-flip" onclick="event.stopPropagation();flipCard(this)" aria-label="Show back">⟲ Flip</button>` : "";

  return `
    <div class="product-card pc-below" data-index="${index}" data-collection="${String(product.collection || "").replace(/"/g, "")}">
      <div class="product-image-wrap${canFlip ? " swipeable" : ""}"${wrapAttrs}>
        <img
          src="${imageSrc}"
          class="product-image"
          alt="${product.name}"
          loading="lazy"
          onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${frontSrc}';}else{this.onerror=null;this.src='images/lunara-website-logo.png';}"
        >
        ${flipBtn}
        <button class="fav-btn ${isFav ? "active" : ""}" onclick="event.stopPropagation();toggleFavorite('${product.id}', this)">🦋</button>
      </div>
      <div class="product-info-mini">
        <h4 class="mini-name">${product.name}</h4>
        <div class="mini-meta-row">
          <span class="product-price">${formatCurrency(activeDisplayPrice)}</span>
          ${sum ? `<span class="mini-rating">★ ${sum.avg} (${sum.count})</span>` : ""}
        </div>
        ${product.comingSoon
          ? `<button type="button" class="pc-add notify" onclick="event.stopPropagation();notifyMe('${escapeHtml(product.name)}')">Notify me</button>`
          : `<button type="button" class="pc-cart" aria-label="Add to cart" title="Add to cart" onclick="event.stopPropagation();quickAdd(${index}, event)">🛒</button>`}
      </div>
    </div>
  `;
}

function displayProducts(products) {
  // Clear all product sections
  Object.values(TYPE_SECTION_MAP).forEach(sectionId => {
    const section = document.getElementById(sectionId);
    if (section) {
      const grid = section.querySelector(".products");
      if (grid) grid.innerHTML = "";
    }
  });

  if (!products.length) return;

  // Sort so plain items appear first within each type
  const sorted = [...products].sort((a, b) => {
    const aPlain = /plain/i.test(a.name) ? 0 : 1;
    const bPlain = /plain/i.test(b.name) ? 0 : 1;
    return aPlain - bPlain;
  });
  // Keep storeProducts in sync with sort order so index lookups (addToCart, etc.) still work
  storeProducts = sorted;

  let globalIndex = 0;
  sorted.forEach((product) => {
    if (product.homeHidden) return; // shown from the ☰ menu instead
    const index = storeProducts.indexOf(product); // matches openProductDetail(index)
    const isFav = favorites.includes(product.id);

    try {
      const card = document.createElement("div");
      card.innerHTML = buildMiniProductCard(product, index, isFav);
      const cardEl = card.firstElementChild;

      // Find the correct section for this product type
      const sectionId = TYPE_SECTION_MAP[String(product.type || "").toLowerCase()];
      const section = sectionId ? document.getElementById(sectionId) : null;
      const grid = section ? section.querySelector(".products") : null;
      if (grid && cardEl) {
        grid.appendChild(cardEl);
      }
    } catch (err) {
      console.error("Could not draw product:", product && product.id, err);
    }
    // If no matching section, skip — API products with unknown types don't show
  });

  renderFavorites();
  initLookbook();
}

window.updatePremiumPricing = function(index) {
  const product = storeProducts[index];
  if (!product) return;
  const size = document.getElementById(`size-${index}`)?.value || "M";
  const color = document.getElementById(`color-${index}`)?.value || "black";
  const price = getCalculatedRegionalPrice(product, size, color);
  const priceDisplay = document.getElementById(`price-display-${index}`);
  const anchorDisplay = document.getElementById(`anchor-display-${index}`);
  if (priceDisplay) priceDisplay.innerText = formatCurrency(price);
  if (anchorDisplay) {
    const ap = getAnchorPrice(product.type, color, size);
    if (ap) anchorDisplay.innerText = ap;
  }
};

// ==========================
// 📏 SIZE GUIDE
// ==========================
const SIZE_GUIDE_DATA = {
  hoodie: {
    headers: ["Size", "Chest (cm)", "Length (cm)", "Sleeve (cm)"],
    rows: [
      ["S",   "96",  "67", "84"],
      ["M",   "101", "70", "86"],
      ["L",   "106", "72", "88"],
      ["XL",  "111", "74", "90"],
      ["2XL", "116", "76", "92"],
      ["3XL", "121", "78", "94"],
    ]
  },
  sweatshirt: {
    headers: ["Size", "Chest (cm)", "Length (cm)", "Sleeve (cm)"],
    rows: [
      ["S",   "96",  "66", "83"],
      ["M",   "101", "69", "85"],
      ["L",   "106", "71", "87"],
      ["XL",  "111", "73", "89"],
      ["2XL", "116", "75", "91"],
    ]
  },
  tshirt: {
    headers: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)"],
    rows: [
      ["S",   "91",  "69", "43"],
      ["M",   "96",  "72", "46"],
      ["L",   "101", "74", "48"],
      ["XL",  "106", "77", "51"],
      ["2XL", "111", "79", "53"],
    ]
  },
  longsleeve: {
    headers: ["Size", "Chest (cm)", "Length (cm)", "Sleeve (cm)"],
    rows: [
      ["S",   "91",  "69", "84"],
      ["M",   "96",  "72", "86"],
      ["L",   "101", "74", "88"],
      ["XL",  "106", "77", "90"],
      ["2XL", "111", "79", "92"],
    ]
  },
  sweatpants: {
    headers: ["Size", "Waist (cm)", "Hip (cm)", "Inseam (cm)"],
    rows: [
      ["XS",  "64–74",  "88",  "76"],
      ["S",   "70–80",  "94",  "77"],
      ["M",   "76–86",  "100", "78"],
      ["L",   "82–92",  "106", "79"],
      ["XL",  "88–98",  "112", "80"],
      ["2XL", "94–104", "118", "81"],
      ["3XL", "100–110","124", "82"],
    ]
  }
};

// Real size-chart images uploaded to the repo — shown instead of the generic table below.
// If an image is missing (e.g. sweatpants until it's uploaded), the table automatically shows instead.
const SIZE_CHART_IMAGE = {
  hoodie:     "images/nova-collection/size-chart.png",
  tshirt:     "images/shirts/size-chart.png",
  longsleeve: "images/long-sleeve-shirts/size-chart.png",
  sweatshirt: "images/sweatshirts/size-chart.png",
  sweatpants: "images/sweatpants/size-chart.png"
};

window.openSizeGuide = function(type) {
  const t = String(type || "").toLowerCase();
  const data = SIZE_GUIDE_DATA[t] || SIZE_GUIDE_DATA.tshirt;
  const label = { hoodie: "Hoodie", sweatshirt: "Sweatshirt", tshirt: "T-Shirt", longsleeve: "Long Sleeve T-Shirt", sweatpants: "Sweatpants" }[t] || "Item";
  const chartImage = SIZE_CHART_IMAGE[t];

  const headerRow = data.headers.map(h => `<th>${h}</th>`).join("");
  const bodyRows = data.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("");

  const modal = document.getElementById("size-guide-modal");
  const content = document.getElementById("size-guide-content");
  if (!modal || !content) return;
  content.innerHTML = `
    <h3 style="margin-bottom:14px;">📏 ${label} Size Guide</h3>
    <img src="${chartImage}" alt="${label} size chart"
         style="width:100%;border-radius:8px;margin-bottom:12px;"
         onerror="this.style.display='none'; document.getElementById('size-guide-fallback-table').style.display='block';">
    <div id="size-guide-fallback-table" style="display:none;">
      <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">Measurements are of the garment, not the body. When in doubt, size up.</p>
      <table class="size-guide-table">
        <thead><tr>${headerRow}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    </div>
    <button onclick="document.getElementById('size-guide-modal').classList.remove('active')" style="margin-top:16px;width:100%;">Close</button>
  `;
  modal.classList.add("active");
};

// ==========================
// 📧 EMAIL CAPTURE
// ==========================
window.submitEmailCapture = async function() {
  const email = document.getElementById("email-capture-input")?.value?.trim();
  const btn = document.getElementById("email-capture-btn");
  const msg = document.getElementById("email-capture-msg");
  if (!email || !email.includes("@")) {
    if (msg) { msg.textContent = "Please enter a valid email."; msg.style.color = "tomato"; }
    return;
  }
  if (btn) btn.disabled = true;
  // Store locally + send to your email list (replace URL with Formspree or Mailchimp endpoint)
  const stored = JSON.parse(localStorage.getItem("lunaraEmails") || "[]");
  if (!stored.includes(email)) { stored.push(email); localStorage.setItem("lunaraEmails", JSON.stringify(stored)); }
  if (msg) { msg.textContent = "✦ Welcome to the universe! 🦋"; msg.style.color = "var(--accent)"; }
  setTimeout(() => {
    document.getElementById("email-capture-modal")?.classList.remove("active");
    localStorage.setItem("lunaraEmailCaptured", "1");
  }, 1800);
};

function initEmailCapture() {
  if (localStorage.getItem("lunaraEmailCaptured")) return;
  setTimeout(() => {
    const modal = document.getElementById("email-capture-modal");
    if (modal) modal.classList.add("active");
  }, 4000);
}

// ==========================
// 🔢 LIVE ORDER COUNTER
// ==========================
function initOrderCounter() {
  const updateCounter = () => {
    const orders = JSON.parse(localStorage.getItem("lunaraOrderCount") || "0");
    const el = document.getElementById("live-order-count");
    if (el) el.textContent = orders;
  };
  updateCounter();
  setInterval(updateCounter, 5000);
}

function incrementOrderCounter() {
  const current = parseInt(localStorage.getItem("lunaraOrderCount") || "0");
  localStorage.setItem("lunaraOrderCount", current + 1);
}

// ==========================
// 🎟️ DISCOUNT CODES
// ==========================
const DISCOUNT_CODES = JSON.parse(localStorage.getItem("lunaraDiscountCodes") || "{}");

window.applyDiscountCode = function() {
  const input = document.getElementById("discount-input");
  const msg = document.getElementById("discount-msg");
  if (!input || !msg) return;
  const code = input.value.trim().toUpperCase();
  const discount = DISCOUNT_CODES[code];
  if (!discount) {
    msg.textContent = "Invalid code."; msg.style.color = "tomato"; return;
  }
  if (discount.used && discount.oneTime) {
    msg.textContent = "This code has already been used."; msg.style.color = "tomato"; return;
  }
  activeDiscount = { code, percent: discount.percent };
  msg.textContent = `✅ ${discount.percent}% off applied!`; msg.style.color = "var(--accent)";
  updateCart();
};

let activeDiscount = null;
function changeColor(index) {
  const product = storeProducts[index];
  const color = document.getElementById(`color-${index}`)?.value || "black";
  const img = document.getElementById(`img-${index}`);
  if (!img || !product) return;

  const type = String(product.type || "").toLowerCase();
  const wrap = img.closest("[data-front]");
  const newFront = getImagePath(product, color);
  const backColor = type === "sweatpants" ? "white" : color;
  const folder = (typeof IMAGE_FOLDER_MAP !== "undefined") ? IMAGE_FOLDER_MAP[product.id] : null;
  const newBack = folder ? `images/${folder}/back-${backColor}.png` : null;

  if (wrap) {
    // Update data attributes so swipe still works after color change
    wrap.dataset.front = newFront;
    if (newBack) wrap.dataset.back = newBack;
    // Show whichever side is currently showing
    const showing = wrap.dataset.showing || "front";
    img.src = (showing === "back" && newBack) ? newBack : newFront;
    // Preload the side not currently shown, so the swipe stays lag-free
    new Image().src = newFront;
    if (newBack) new Image().src = newBack;
  } else {
    img.src = newFront;
  }

  // Update main price for the newly selected color
  const size = document.getElementById(`size-${index}`)?.value || "M";
  const price = getCalculatedRegionalPrice(product, size, color);
  const priceDisplay = document.getElementById(`price-display-${index}`);
  if (priceDisplay) priceDisplay.innerText = formatCurrency(price);

  // Update anchor price
  const anchorDisplay = document.getElementById(`anchor-display-${index}`);
  if (anchorDisplay) {
    const ap = getAnchorPrice(product.type, color, size);
    if (ap) anchorDisplay.innerText = ap;
  }
}

// ==========================
// ❤️ FAVORITES
// ==========================
function toggleFavorite(id, el) {
  if (!id) return;
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
    if (el) el.classList.remove("active");
  } else {
    favorites.push(id);
    if (el) el.classList.add("active");
  }
  saveFavorites();
  renderFavorites();
  renderMenuCollections();
}

// ==========================
// ❤️ RENDER FAVOURITES SECTION
// ==========================
function renderFavorites() {
  const section = document.getElementById("favorites");
  const grid = section ? section.querySelector(".products") : null;
  if (!grid) return;

  grid.innerHTML = "";

  if (!favorites.length) {
    grid.innerHTML = `<p style="color:var(--muted);grid-column:1/-1;text-align:center;">No favourites yet — tap the 🦋 on any product to save it here.</p>`;
    return;
  }

  favorites.forEach((favId) => {
    const index = storeProducts.findIndex(p => p.id === favId);
    if (index === -1) return; // product no longer exists
    const product = storeProducts[index];
    if (String(product.type || "").toLowerCase() === "longsleeve") return; // long sleeves retired

    const card = document.createElement("div");
    card.innerHTML = buildMiniProductCard(product, index, true);
    if (card.firstElementChild) grid.appendChild(card.firstElementChild);
  });
}

// ==========================
// 🔍 PRODUCT DETAIL MODAL — description, reviews, "you might also like"
// ==========================
window.openProductDetail = function(index) {
  const product = storeProducts[index];
  if (!product) return;

  const isFav = favorites.includes(product.id);
  const isSweatpants = String(product.type || "").toLowerCase() === "sweatpants";
  const defaultColor = isSweatpants ? "white" : ((product.colors && product.colors[0]) || "black");
  const imageSrc = getImagePath(product, defaultColor);
  const defaultSize = product.pricing?.["M"] !== undefined ? "M" : Object.keys(product.pricing || {})[0] || "M";
  const activeDisplayPrice = getCalculatedRegionalPrice(product, defaultSize, defaultColor);
  const sizes = Object.keys(product.pricing || { "S": 0, "M": 0, "L": 0, "XL": 0 });
  const sum = reviewSummary(product.id);
  const reviews = sum ? sum.count : 0;

  let finalColors;
  if (isSweatpants) {
    finalColors = ["white"];
  } else if (product.colors && product.colors.length) {
    finalColors = product.colors.filter(c => !(c === "stone-blue" && userCountry === "ZA"));
  } else {
    const dynamicColors = [...new Set(Object.keys(product.variants || {}).map(k => k.split("-").slice(1).join("-")))]
      .filter(c => !(c === "stone-blue" && userCountry === "ZA"));
    finalColors = dynamicColors.length ? dynamicColors : ["black", "white"];
  }

  const type = String(product.type || "").toLowerCase();
  const isPlain = /plain/i.test(product.id || "");
  const hasBack = (type === "hoodie" || type === "sweatshirt" || type === "longsleeve" || type === "sweatpants" || (type === "tshirt" && isPlain)) && !NO_BACK_IDS.includes(product.id);
  const backColor = type === "sweatpants" ? "white" : defaultColor;
  const backSrc = hasBack ? `images/${IMAGE_FOLDER_MAP[product.id]}/back-${backColor}.png` : null;
  const showBackFirst = hasBack && type !== "sweatpants" && type !== "longsleeve" && type !== "tshirt";
  const displaySrc = showBackFirst ? backSrc : imageSrc;
  const initialShowing = showBackFirst ? "back" : "front";
  if (hasBack) { new Image().src = imageSrc; new Image().src = backSrc; }

  const anchorHtml = (() => {
    const ap = getAnchorPrice(product.type, defaultColor, defaultSize);
    return ap ? `<p class="anchor-price" id="anchor-display-${index}">${ap}</p>` : "";
  })();

  const content = document.getElementById("pdp-content");
  if (!content) return;

  content.innerHTML = `
    <div class="pdp-gallery-wrap">
      <div class="product-image-wrap pdp-gallery${hasBack ? " swipeable" : ""}"
           ${hasBack ? `data-front="${imageSrc}" data-back="${backSrc}" data-showing="${initialShowing}"` : ""}>
        <img
          id="img-${index}"
          src="${displaySrc}"
          class="product-image"
          alt="${product.name}"
          onerror="this.onerror=null;this.src='images/lunara-website-logo.png';"
        >
        ${hasBack ? `<div class="swipe-hint">${showBackFirst ? "swipe →" : "swipe ←"}</div>` : ""}
      </div>
      ${hasBack ? `<button type="button" class="gallery-flip" onclick="flipGallery(this)">⟲ Show ${showBackFirst ? "front" : "back"}</button>` : ""}
    </div>

    <div class="pdp-info">
      <div class="product-top">
        <h4>${product.name}</h4>
        <button class="fav-btn ${isFav ? "active" : ""}" onclick="toggleFavorite('${product.id}', this)">🦋</button>
      </div>

      ${anchorHtml}
      <p class="product-price" id="price-display-${index}">${formatCurrency(activeDisplayPrice)}</p>
      <p class="product-reviews">${sum ? `★ ${sum.avg} · ${sum.count} review${sum.count !== 1 ? "s" : ""}` : "No reviews yet"}</p>

      <select id="size-${index}" onchange="updatePremiumPricing(${index})">
        ${sizes.map(size => `<option value="${size}" ${size === defaultSize ? "selected" : ""}>${size}</option>`).join("")}
      </select>
      <span class="size-guide-link" onclick="openSizeGuide('${product.type}')">Size guide</span>

      ${finalColors.length > 1
        ? `<select id="color-${index}" onchange="changeColor(${index})">
            ${finalColors.map(color => `<option value="${color}" ${color === defaultColor ? "selected" : ""}>${color.charAt(0).toUpperCase() + color.slice(1)}</option>`).join("")}
          </select>`
        : `<input type="hidden" id="color-${index}" value="${finalColors[0] || defaultColor}">`
      }

      ${product.comingSoon
        ? `<button type="button" class="notify-btn" onclick="notifyMe('${escapeHtml(product.name)}')">Notify me when it's back</button>`
        : `<button onclick="addToCart(${index}, event)">Add to Cart →</button>`}
    </div>

    <div class="pdp-tabs">
      <button class="pdp-tab-btn active" data-tab="desc" onclick="switchPdpTab(this,'desc')">Description</button>
      <button class="pdp-tab-btn" data-tab="rev" onclick="switchPdpTab(this,'rev')">Reviews (${reviews})</button>
    </div>
    <div class="pdp-tab-panel" data-panel="desc">
      <p>${getProductDescription(product)}</p>
    </div>
    <div class="pdp-tab-panel hidden" data-panel="rev">
      ${buildReviewsPanel(product)}
    </div>

    <div class="pdp-recs">
      <h3>You Might Also Like</h3>
      <div class="pdp-recs-row">${buildRecommendations(product, index)}</div>
    </div>
  `;

  document.getElementById("product-detail-overlay")?.classList.add("active");
};

window.closeProductDetail = function(event) {
  if (event && event.target !== document.getElementById("product-detail-overlay")) return;
  document.getElementById("product-detail-overlay")?.classList.remove("active");
};

window.flipGallery = function (btn) {
  const wrap = btn.parentElement.querySelector(".swipeable");
  if (!wrap) return;
  swapImage(wrap);
  btn.textContent = wrap.dataset.showing === "back" ? "⟲ Show front" : "⟲ Show back";
};

window.switchPdpTab = function(btn, tab) {
  const box = btn.closest(".pdp-box") || document;
  box.querySelectorAll(".pdp-tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  box.querySelectorAll(".pdp-tab-panel").forEach(p => {
    p.classList.toggle("hidden", p.dataset.panel !== tab);
  });
};

// Star breakdown + real reviews if the product has any (collections.js can add
// a `reviews: [{name, rating, text}]` array per product later); otherwise an
// honest empty state rather than invented quotes.
function buildReviewsPanel(product) {
  const list = reviewsFor(product.id);
  if (!list.length) {
    return '<p class="pdp-review-empty">No reviews yet for this piece. Reviews appear here after we have checked them. You can leave one in the Customer reviews section at the bottom of the page.</p>';
  }
  return list.map(r => `
    <div class="pdp-review-item">
      <p class="pdp-review-stars">${"★".repeat(Number(r.rating))}${"☆".repeat(5 - Number(r.rating))} <strong>${escapeHtml(r.name)}</strong></p>
      <p class="pdp-review-text">${escapeHtml(r.comment)}</p>
    </div>`).join("");
}

// Prefer other products of the same type, then same collection, then anything else.
function buildRecommendations(product, currentIndex) {
  const sameType = [];
  const sameCollection = [];
  const rest = [];
  storeProducts.forEach((p, i) => {
    if (i === currentIndex) return;
    if (p.type === product.type) sameType.push(i);
    else if (p.collection === product.collection) sameCollection.push(i);
    else rest.push(i);
  });
  const pickIndexes = [...sameType, ...sameCollection, ...rest].slice(0, 8);
  return pickIndexes.map(i => buildMiniProductCard(storeProducts[i], i, favorites.includes(storeProducts[i].id))).join("");
}

// ==========================
// 🛒 ADD TO CART
// ==========================
window.notifyMe = function (name) {
  const subject = encodeURIComponent("Notify me: " + name);
  window.location.href = "mailto:lunarasuniverse@gmail.com?subject=" + subject;
};

// Add to cart straight from a card: uses the default size (M) and first colour,
// without opening the product page. Temporary fields are removed afterwards.
window.quickAdd = function (index, event) {
  const product = storeProducts[index];
  if (!product) return;
  const defaultColor = (product.colors && product.colors[0]) || "black";
  const defaultSize = product.pricing?.["M"] !== undefined ? "M" : Object.keys(product.pricing || {})[0] || "M";
  const made = [];
  const add = (id, value) => {
    if (document.getElementById(id)) return;
    const el = document.createElement("input");
    el.type = "hidden"; el.id = id; el.value = value;
    document.body.appendChild(el); made.push(el);
  };
  add(`size-${index}`, defaultSize);
  add(`color-${index}`, defaultColor);
  try { addToCart(index, event); }
  finally { made.forEach(el => el.remove()); }
};

function addToCart(index, event) {
  const coming = storeProducts[index] && storeProducts[index].comingSoon;
  if (coming) { alert("This piece is coming soon. Tap \"Notify me\" to be the first to know."); return; }
  const product = storeProducts[index];
  if (!product) return;

  const size = document.getElementById(`size-${index}`)?.value || "M";
  const color = document.getElementById(`color-${index}`)?.value || "white";
  const image = getImagePath(product, color);
  const type = String(product.type || "").toLowerCase();

  if (!product.printify && !product.printful && !product.prodigi && !product.yoycol && !product.merchize) {
    alert("This product is currently unavailable.");
    return;
  }

  const variantKey = `${size}-${color}`;
  const regionalPrice = getCalculatedRegionalPrice(product, size, color);
  const variantSku = product.variants?.[variantKey]?.sku || product.variants?.[`S-${color}`]?.sku || "LOCAL-PROD";

  // Fulfillment routing:
  // SA  + hoodie/sweatshirt/tshirt/longsleeve → OTC Printing (email triggered at checkout)
  // SA  + sweatpants                          → Printful
  // INT + anything                            → Printify
  const otcTypes = ["hoodie", "sweatshirt", "tshirt", "longsleeve"]; // all go to OTC for SA customers
  const fulfilledByOTC = userCountry === "ZA" && otcTypes.includes(type);
  const fulfilledByPrintful = type === "sweatpants"; // Printful covers SA + international
  const fulfilledByPrintify = userCountry !== "ZA" && type !== "sweatpants";
  const fulfilledByMerchize = Boolean(product.merchize); // Merchize covers SA + international, once enabled

  const existing = cart.find(
    (item) => item.id === product.id && item.size === size && item.color === color
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(regionalPrice),
      size,
      color,
      quantity: 1,
      type: product.type,
      slug: product.slug,
      sku: variantSku,
      printify: product.printify,
      printful: product.printful || false,
      printfulId: product.printfulId || null,
      prodigi: product.prodigi,
      merchize: product.merchize || false,
      fulfilledByOTC,
      fulfilledByPrintful,
      fulfilledByPrintify,
      fulfilledByMerchize,
      designUrl: image
    });
  }

  saveCart();
  updateCart();
  openCart();

  if (event?.target) {
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added ✓";
    btn.style.background = "var(--success)";
    setTimeout(() => {
      btn.innerText = originalText || "Add to Cart →";
      btn.style.background = "";
    }, 1200);
  }
}

// ==========================
// 🧾 CART UI MANAGEMENT
// ==========================
// ==========================
// 🎟️ PROMO CODES
// ==========================
// AMBASSADOR codes = 5% off cart total — for your marketing ambassadors, private,
// shared via personal link, follows normal bundle-override rules (3+/5+ items).
// LUNA15 = YOUR personal buddy code, 15% off, ALWAYS overrides the bundle discount
// regardless of item count. Private — never displayed publicly on the storefront.
// WELCOME10  = 10% off cart total, ONE-TIME USE per customer, type: "welcome" — currently DISABLED (set live: false)
//
// STACKING RULE: no code stacks with another code. Only you control this list —
// customers cannot add, edit, or create their own codes; they can only receive
// ones you've shared with them.
const PROMO_CODES = {
  "WELCOME10":  { percent: 0.10, oneTimeUse: true,  type: "welcome",    live: false }, // flip live:true to launch later

  // ⭐ AMBASSADOR CODE POOL ("buddy discount") — 15 pre-made star-themed codes, 15% each.
  // Give each ambassador/family/friend the next unused code below (flip "assigned" to their name as a note).
  // Never post these publicly — share only via their personal link:
  // https://lunara-universe-tau.vercel.app/?promo=CODE
  "NOVA5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "STAR5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "ORBI5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "GLOW5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "BEAM5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "FLAR5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned

  // 🔒 OWNER-ONLY — for personal test purchases. Charges exact OTC cost price, no profit margin.
  // NEVER share this code publicly. Change it to something else if you're worried it leaked.
  "LUNARAOWNERTEST": { percent: 0, oneTimeUse: false, type: "owner", live: true },

  // 🌟 LUNA15 — YOUR personal buddy code, 15% off, ALWAYS overrides the bundle
  // discount regardless of item count. Distinct from the regular ambassador pool
  // above, which stays at 5% and follows normal bundle-override rules.
  // NEVER post this publicly — share only via your personal QR code/link.
  "LUNA15": { percent: 0.15, oneTimeUse: false, type: "buddy", live: true },
  "VEGA5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "RISE5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "AURA5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "DUST5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "MOON5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "HALO5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "WISP5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "DAWN5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
  "GAZE5": { percent: 0.05, oneTimeUse: false, type: "ambassador", live: true }, // unassigned
};

let activePromos = []; // array of { code, percent, type } — supports stacking

function hasUsedOneTimeCode(code) {
  const used = JSON.parse(localStorage.getItem("lunaraUsedPromoCodes") || "[]");
  return used.includes(code);
}

function markOneTimeCodeUsed(code) {
  const used = JSON.parse(localStorage.getItem("lunaraUsedPromoCodes") || "[]");
  if (!used.includes(code)) {
    used.push(code);
    localStorage.setItem("lunaraUsedPromoCodes", JSON.stringify(used));
  }
}

function getActivePromoMessage() {
  if (!activePromos.length) return "";
  const totalPercent = Math.round(activePromos.reduce((sum, p) => sum + p.percent, 0) * 100);
  const codes = activePromos.map(p => p.code).join(" + ");
  return `✓ ${codes} applied — ${totalPercent}% off!`;
}

// Core apply logic, usable both from the input box and from URL auto-apply
function tryApplyPromoCode(code, msg) {
  code = code.trim().toUpperCase();
  if (!code) return false;

  const promo = PROMO_CODES[code];

  if (!promo || !promo.live) {
    if (msg) { msg.innerText = "Invalid promo code."; msg.style.color = "#f87171"; }
    return false;
  }

  if (promo.oneTimeUse && hasUsedOneTimeCode(code)) {
    if (msg) { msg.innerText = "This code has already been used."; msg.style.color = "#f87171"; }
    return false;
  }

  // Already applied?
  if (activePromos.some(p => p.code === code)) {
    if (msg) { msg.innerText = "This code is already applied."; msg.style.color = "var(--muted)"; }
    return false;
  }

  // Stacking rules:
  // - no code stacks with any other code
  // - two "ambassador" (buddy discount) codes cannot stack together
  // - "welcome" codes don't stack with anything (used alone)
  // - "owner" test code doesn't stack with anything
  if (promo.type === "welcome" && activePromos.length > 0) {
    if (msg) { msg.innerText = "This code can't be combined with other codes."; msg.style.color = "#f87171"; }
    return false;
  }
  if (activePromos.some(p => p.type === "welcome")) {
    if (msg) { msg.innerText = "Remove your current code first to add another."; msg.style.color = "#f87171"; }
    return false;
  }
  if (promo.type === "ambassador" && activePromos.some(p => p.type === "ambassador")) {
    if (msg) { msg.innerText = "Only one code can be used per order."; msg.style.color = "#f87171"; }
    return false;
  }
  // Owner test code doesn't stack with anything, and nothing stacks with it
  if (promo.type === "owner" && activePromos.length > 0) {
    if (msg) { msg.innerText = "Remove your current code first to use this one."; msg.style.color = "#f87171"; }
    return false;
  }
  if (activePromos.some(p => p.type === "owner")) {
    if (msg) { msg.innerText = "This code can't be combined with other codes."; msg.style.color = "#f87171"; }
    return false;
  }
  // Buddy code (LUNA15) doesn't stack with anything, and nothing stacks with it
  if (promo.type === "buddy" && activePromos.length > 0) {
    if (msg) { msg.innerText = "Remove your current code first to use this one."; msg.style.color = "#f87171"; }
    return false;
  }
  if (activePromos.some(p => p.type === "buddy")) {
    if (msg) { msg.innerText = "This code can't be combined with other codes."; msg.style.color = "#f87171"; }
    return false;
  }

  activePromos.push({ code, percent: promo.percent, type: promo.type });
  if (msg) {
    msg.innerText = getActivePromoMessage();
    msg.style.color = "var(--success, #4ade80)";
  }
  return true;
}

window.applyPromo = function() {
  const input = document.getElementById("promo-input");
  const msg = document.getElementById("promo-msg");
  if (!input) return;
  const code = input.value;

  if (!code.trim()) {
    if (msg) { msg.innerText = "Please enter a code."; msg.style.color = "var(--muted)"; }
    return;
  }

  tryApplyPromoCode(code, msg);
  updateCart();
};

// Auto-apply promo codes from a shareable link/QR scan, e.g. ?promo=NOVA5
function autoApplyPromoFromURL() {
  const params = new URLSearchParams(window.location.search);
  const promoParam = params.get("promo");
  if (!promoParam) return;
  const msg = document.getElementById("promo-msg");
  const input = document.getElementById("promo-input");
  const applied = tryApplyPromoCode(promoParam, msg);
  if (applied && input) input.value = promoParam.toUpperCase();
  updateCart();
}

function updateCart() {
  const items = document.getElementById("cart-items");
  if (!items) return;
  items.innerHTML = "";

  if (!cart.length) {
    items.innerHTML = `<p>Your cart is empty.</p>`;
    if (document.getElementById("cart-total")) document.getElementById("cart-total").innerText = formatCurrency(0);
    if (document.getElementById("cart-count")) document.getElementById("cart-count").innerText = "0";
    return;
  }

  cart.forEach((item, i) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <h5>${item.name}</h5>
        <p>Size: ${item.size} | Color: ${item.color}</p>
        <p>Qty: ${item.quantity}</p>
      </div>
      <div>
        <strong>${formatCurrency(item.price * item.quantity)}</strong>
        <br>
        <button onclick="removeFromCart(${i})">Remove</button>
      </div>
    `;
    items.appendChild(row);
  });

  // 🔒 OWNER TEST MODE — must match the same override used in checkout(), or the
  // cart display would show a different number than what's actually charged.
  const OWNER_TEST_ACTIVE_DISPLAY = activePromos.some(p => p.type === "owner");
  const OTC_COST_LOOKUP_DISPLAY = {
    hoodie:     { black: 598.00, white: 575.00, "stone-blue": 575.00 },
    sweatshirt: { black: 540.50, white: 517.50 },
    tshirt:     { black: 277.73, white: 244.38 },
    longsleeve: { black: 358.23, white: 301.88 }
  };
  function getOwnerTestPriceDisplay(item) {
    const type  = String(item.type||"").toLowerCase();
    const color = String(item.color||"black").toLowerCase();
    const map   = OTC_COST_LOOKUP_DISPLAY[type];
    if (!map) return item.price;
    return map[color] || map["black"];
  }

  const subtotal = OWNER_TEST_ACTIVE_DISPLAY
    ? cart.reduce((sum, i) => sum + getOwnerTestPriceDisplay(i) * i.quantity, 0)
    : cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  // 🎁 BUNDLE DEAL: Tiered discounts when buying 3+ items.
  // 3-4 items = 8% off | 5+ items = 10% off
  // Bundle discount takes priority over ALL promo codes (incl. ambassador codes) — they don't stack.
  let bundleActive = false;
  let bundlePercent = 0;
  if (!OWNER_TEST_ACTIVE_DISPLAY) {
    if (itemCount >= 5) {
      bundleActive = true;
      bundlePercent = 0.10;
    } else if (itemCount >= 3) {
      bundleActive = true;
      bundlePercent = 0.08;
    }
  }
  // 🌟 BUDDY DISCOUNT PRIORITY: LUNA15 always wins at 15%, no matter how many items
  // are in the cart — overrides the bundle discount entirely. Regular ambassador
  // codes (5%) still get overridden BY the bundle at 3+/5+ items, as before.
  // Applies to every customer, South African or international.
  const buddyCodeActive = activePromos.some(p => p.type === "buddy");
  const totalPercentOff = OWNER_TEST_ACTIVE_DISPLAY
    ? 0
    : buddyCodeActive
      ? 0.15
      : (bundleActive ? bundlePercent : (activeDiscount ? activeDiscount.percent / 100 : activePromos.reduce((sum, p) => sum + p.percent, 0)));
  const ownerShippingDisplay = OWNER_TEST_ACTIVE_DISPLAY && cart.some(i => OTC_COST_LOOKUP_DISPLAY[String(i.type||"").toLowerCase()]) ? 100 : 0;
  const total = subtotal * (1 - totalPercentOff) + ownerShippingDisplay;

  // Show bundle messaging in the promo area
  const msg = document.getElementById("promo-msg");
  const promoRow = document.querySelector(".promo-row");
  const promoHint = document.querySelector(".promo-hint");
  if (OWNER_TEST_ACTIVE_DISPLAY) {
    if (msg) { msg.innerText = `🔒 Owner test mode — charging exact OTC cost, no profit margin.`; msg.style.color = "var(--success, #4ade80)"; }
    if (promoRow) promoRow.style.display = "none";
    if (promoHint) promoHint.style.display = "none";
  } else if (buddyCodeActive) {
    if (msg) { msg.innerText = `✨ Buddy discount active — 15% off your order!`; msg.style.color = "var(--success, #4ade80)"; }
    if (promoRow) promoRow.style.display = "none";
    if (promoHint) promoHint.style.display = "none";
  } else if (bundleActive) {
    const discountPercent = Math.round(bundlePercent * 100);
    if (msg) { msg.innerText = `🎁 Bundle deal active — ${discountPercent}% off your order!`; msg.style.color = "var(--success, #4ade80)"; }
    if (promoRow) promoRow.style.display = "none";
    if (promoHint) promoHint.style.display = "none";
  } else {
    if (promoRow) promoRow.style.display = "";
    if (msg && !activePromos.length) msg.innerText = "";
    else if (msg && activePromos.length) msg.innerText = getActivePromoMessage();
  }

  if (document.getElementById("cart-total")) document.getElementById("cart-total").innerText = formatCurrency(total);
  if (document.getElementById("cart-count")) document.getElementById("cart-count").innerText = cart.reduce((sum, i) => sum + i.quantity, 0);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

function openCart() {
  document.getElementById("cart-panel")?.classList.add("open");
  document.body.classList.add("cart-open");
}

function closeCart() {
  document.getElementById("cart-panel")?.classList.remove("open");
  document.body.classList.remove("cart-open");
}

// ==========================
// 👤 CUSTOMER PROFILE AUTO-FILL
// ==========================
function autoFillUserProfile() {
  // Pull existing session variables from localStorage or global object contexts if available
  const savedProfile = JSON.parse(localStorage.getItem("lunaraCustomerProfile"));
  if (!savedProfile) return;

  const emailField = document.getElementById("customer-email");
  const addressField = document.getElementById("customer-address1");
  const countryField = document.getElementById("customer-country");
  const phoneField = document.getElementById("customer-phone");
  const cityField = document.getElementById("customer-city");
  const regionField = document.getElementById("customer-region");
  const zipField = document.getElementById("customer-zip");
  const firstField = document.getElementById("customer-first-name");
  const lastField = document.getElementById("customer-last-name");

  if (emailField && savedProfile.email) emailField.value = savedProfile.email;
  if (addressField && savedProfile.address1) addressField.value = savedProfile.address1;
  if (countryField && savedProfile.country) countryField.value = savedProfile.country;
  if (phoneField && savedProfile.phone) phoneField.value = savedProfile.phone;
  if (cityField && savedProfile.city) cityField.value = savedProfile.city;
  if (regionField && savedProfile.region) regionField.value = savedProfile.region;
  if (zipField && savedProfile.zip) zipField.value = savedProfile.zip;
  if (firstField && savedProfile.firstName) firstField.value = savedProfile.firstName;
  if (lastField && savedProfile.lastName) lastField.value = savedProfile.lastName;
}

// ==========================
// 📦 OTC PRINTING — PLACEMENT RULES
// Each product type has defined print placement zones.
// These are included in the automated OTC order email so the printer
// knows exactly where each design goes on each garment.
//
// ⚠️  Update these placements once you send your placement guide.
//     The structure is: productId → array of placement instructions.
//     If a product isn't listed here, it falls back to type-level defaults.
// ==========================
// ==========================
// 🗂️ OTC PLACEMENT FILE NAMES
// These are the EXACT print file names OTC Printing receives per garment type.
// Each placement has:
//   zone       → where on the garment it gets printed
//   file(color)→ the exact filename they need, based on the customer's chosen color
//
// T-SHIRTS:
//   Front  → "{Design} {Color} t-shirt front.png"         (design-specific)
//   Left sleeve  → "Universe All {Color} T-shirts Left Sleeve.png"
//   Right sleeve → "Lunara All {Color} T-shirts Right Sleeve.png"
//
// LONG SLEEVE T-SHIRTS:
//   Front        → "{Design} {Color} long sleeve t-shirt front.png" (design-specific)
//   Right sleeve → "Universe All {Color} Long Sleeve T-shirts Right Sleeve.png"
//   Back         → "Lunara All {Color} Long sleeve T-shirts Back.png"
//
// HOODIES:
//   Back         → "{Design} {Color} Hoodie Back.png"      (design-specific)
//   Front        → "Lunara All {Color} Hoodies & Sweatshirts Front.png"
//   Left sleeve  → "Universe All {Color} Hoodies & Sweatshirts Left Sleeve.png"
//
// SWEATSHIRTS:
//   Back         → "{Design} {Color} Sweatshirt Back.png"  (design-specific)
//   Front        → "Lunara All {Color} Hoodies & Sweatshirts Front.png"
//   Left sleeve  → "Universe All {Color} Hoodies & Sweatshirts Left Sleeve.png"
// ==========================

// Design name map: product id → the exact design name used in the file names
const DESIGN_NAMES = {
  "lunara-butterfly-tshirt":       "Butterfly",
  "lunara-compass-tshirt":         "Compass",
  "lunara-cosmic-eye-tshirt":      "Cosmic Eye",
  "lunara-drip-smile-tshirt":      "Drip Smile",
  "lunara-energy-bloom-tshirt":    "Energy Bloom",
  "lunara-jellyfish-tshirt":       "Jellyfish",
  "lunara-mushroom-tshirt":        "Mushroom",
  "nova-butterfly-hoodie":         "Butterfly",
  "nova-compass-hoodie":           "Compass",
  "nova-cosmic-eye-hoodie":        "Cosmic Eye",
  "nova-drip-smile-hoodie":        "Drip Smile",
  "nova-energy-bloom-hoodie":      "Energy Bloom",
  "nova-jellyfish-hoodie":         "Jellyfish",
  "nova-mushroom-hoodie":          "Mushroom",
  "lunara-butterfly-sweatshirt":   "Butterfly",
  "lunara-compass-sweatshirt":     "Compass",
  "lunara-cosmic-eye-sweatshirt":  "Cosmic Eye",
  "lunara-drip-smile-sweatshirt":  "Drip Smile",
  "lunara-energy-bloom-sweatshirt":"Energy Bloom",
  "lunara-jellyfish-sweatshirt":   "Jellyfish",
  "lunara-mushroom-sweatshirt":    "Mushroom",
  "lunara-butterfly-longsleeve":   "Butterfly",
  "lunara-compass-longsleeve":     "Compass",
  "lunara-cosmic-eye-longsleeve":  "Cosmic Eye",
  "lunara-drip-smile-longsleeve":  "Drip Smile",
  "lunara-energy-bloom-longsleeve":"Energy Bloom",
  "lunara-jellyfish-longsleeve":   "Jellyfish",
  "lunara-mushroom-longsleeve":    "Mushroom"
};

function getOTCPlacements(product, color) {
  const type   = String(product?.type || "").toLowerCase();
  const design = DESIGN_NAMES[product?.id] || product?.name?.replace(/ (T-shirt|Hoodie|Sweatshirt|Long Sleeve.*)/i, "").trim() || "Design";
  // Both design files and Lunara/Universe branding files use the same garment color
  // Black garment → all Black files, White garment → all White files
  const garment = color ? color.charAt(0).toUpperCase() + color.slice(1) : "Black";
  const ink = garment; // same color throughout

  if (type === "tshirt") {
    return [
      { zone: "Front",        file: `${design} ${garment} t-shirt front.png` },
      { zone: "Left sleeve",  file: `Universe All ${ink} T-shirts Left Sleeve.png` },
      { zone: "Right sleeve", file: `Lunara All ${ink} T-shirts Right Sleeve.png` }
    ];
  }
  if (type === "longsleeve") {
    return [
      { zone: "Front",        file: `${design} ${garment} long sleeve t-shirt front.png` },
      { zone: "Right sleeve", file: `Universe All ${ink} Long Sleeve T-shirts Right Sleeve.png` },
      { zone: "Back",         file: `Lunara All ${ink} Long sleeve T-shirts Back.png` }
    ];
  }
  if (type === "hoodie") {
    return [
      { zone: "Back",        file: `${design} ${garment} Hoodie Back.png` },
      { zone: "Front",       file: `Lunara All ${ink} Hoodies & Sweatshirts Front.png` },
      { zone: "Left sleeve", file: `Universe All ${ink} Hoodies & Sweatshirts Left Sleeve.png` }
    ];
  }
  if (type === "sweatshirt") {
    return [
      { zone: "Back",        file: `${design} ${garment} Sweatshirt Back.png` },
      { zone: "Front",       file: `Lunara All ${ink} Hoodies & Sweatshirts Front.png` },
      { zone: "Left sleeve", file: `Universe All ${ink} Hoodies & Sweatshirts Left Sleeve.png` }
    ];
  }
  // Fallback
  return [{ zone: "Front", file: `${design} ${garment} front.png` }];
}

// Builds the structured data payload for the OTC order.
// This gets sent to /api/otc-order which will trigger your Wix automation.
// Each item includes: name, size, color, quantity, and placement instructions.
function buildOTCPayload(customer, items) {
  return {
    orderId: localStorage.getItem("lunara_order_id") || "LUNARA-" + Date.now(),
    customer: {
      name: `${customer.firstName} ${customer.lastName}`,
      email: customer.email,
      phone: customer.phone || "",
      address: [
        customer.address1,
        customer.city,
        customer.region,
        customer.zip,
        "South Africa"
      ].filter(Boolean).join(", ")
    },
    items: items.map(item => {
      const product = storeProducts.find(p => p.id === item.id) || {};
      const placements = getOTCPlacements(product, item.color);
      return {
        productName: item.name,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        placements
      };
    })
  };
}

// ==========================
// 💳 CHECKOUT
// ==========================
async function checkout() {
  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  // Consent gate: browsing is allowed without agreeing, but buying is not
  let consent = null;
  try { consent = localStorage.getItem("lunaraCookieConsent"); } catch (e) {}
  if (consent !== "accepted") {
    alert("Before you check out, please agree to our privacy policy, terms and cookie policy.");
    if (window.lunaraCookieSettings) window.lunaraCookieSettings(); // shows the consent banner again
    return;
  }

  const firstName = document.getElementById("customer-first-name")?.value;
  const lastName = document.getElementById("customer-last-name")?.value;
  const email = document.getElementById("customer-email")?.value;
  const country = document.getElementById("customer-country")?.value || userCountry;

  // If key details are missing, open the details modal instead of alerting
  if (!firstName || !lastName || !email) {
    openDetailsModal();
    return;
  }

  const phone = document.getElementById("customer-phone")?.value;
  const address1 = document.getElementById("customer-address1")?.value;
  const city = document.getElementById("customer-city")?.value;
  const region = document.getElementById("customer-region")?.value;
  const zip = document.getElementById("customer-zip")?.value;

  // Cache shipping info for next visit
  const customerProfile = { firstName, lastName, email, country, phone, address1, city, region, zip };
  localStorage.setItem("lunaraCustomerProfile", JSON.stringify(customerProfile));

  // 🔒 OWNER TEST MODE — if the owner-only code is active, charge exact OTC
  // cost price instead of the normal marked-up price (no profit, for personal test orders)
  const OWNER_TEST_ACTIVE = activePromos.some(p => p.type === "owner");
  const OTC_COST_LOOKUP = {
    hoodie:     { black: 598.00, white: 575.00, "stone-blue": 575.00 },
    sweatshirt: { black: 540.50, white: 517.50 },
    tshirt:     { black: 277.73, white: 244.38 },
    longsleeve: { black: 358.23, white: 301.88 }
  };
  function getOwnerTestPrice(item) {
    const type  = String(item.type||"").toLowerCase();
    const color = String(item.color||"black").toLowerCase();
    const map   = OTC_COST_LOOKUP[type];
    if (!map) return item.price; // sweatpants / no cost data — charge normal price
    return map[color] || map["black"];
  }

  const subtotal = OWNER_TEST_ACTIVE
    ? cart.reduce((sum, i) => sum + getOwnerTestPrice(i) * i.quantity, 0)
    : cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  let bundleActive = false;
  let bundlePercent = 0;
  if (!OWNER_TEST_ACTIVE) {
    if (itemCount >= 5) {
      bundleActive = true;
      bundlePercent = 0.10;
    } else if (itemCount >= 3) {
      bundleActive = true;
      bundlePercent = 0.08;
    }
  }
  // 🌟 BUDDY DISCOUNT PRIORITY: always wins at 15%, overriding the bundle discount —
  // same rule as the cart display, applies to every customer regardless of region.
  const buddyCodeActiveCheckout = activePromos.some(p => p.type === "buddy");
  const totalPercentOff = OWNER_TEST_ACTIVE
    ? 0
    : buddyCodeActiveCheckout
      ? 0.15
      : (bundleActive ? bundlePercent : (activeDiscount ? activeDiscount.percent / 100 : activePromos.reduce((sum, p) => sum + p.percent, 0)));
  // Owner test mode: add the real R100 OTC shipping once per order, matching what
  // it actually costs to fulfill — not just the raw production cost with no shipping.
  const ownerShipping = OWNER_TEST_ACTIVE && cart.some(i => OTC_COST_LOOKUP[String(i.type||"").toLowerCase()]) ? 100 : 0;
  const total = subtotal * (1 - totalPercentOff) + ownerShipping;
  const orderId = "LUNARA-" + Date.now();
  localStorage.setItem("lunara_order_id", orderId);

  // Lock one-time-use promo codes (e.g. WELCOME10) so they can't be reused
  // (skipped automatically if the bundle deal applied instead of a promo code)
  if (!bundleActive) {
    activePromos.forEach(p => {
      if (PROMO_CODES[p.code]?.oneTimeUse) markOneTimeCodeUsed(p.code);
    });
  }

  // Promo codes are tied to THIS order only — clear them now so they never
  // carry over into the customer's next visit or next purchase.
  activePromos = [];
  const promoInputEl = document.getElementById("promo-input");
  const promoMsgEl = document.getElementById("promo-msg");
  if (promoInputEl) promoInputEl.value = "";
  if (promoMsgEl) promoMsgEl.innerText = "";

  // Split cart: OTC items (SA local fulfillment) vs Printful items (sweatpants, all regions)
  const otcItems = cart.filter(i => i.fulfilledByOTC);
  const printfulItems = cart.filter(i => i.printful && !i.fulfilledByOTC);

  // SA customers with hoodies/sweatshirts/tees:
  // Fire OTC Printing email trigger via /api/otc-order.
  // This is a non-blocking background call — PayFast payment still proceeds.
  // Your Wix automation picks up from there once you wire it in.
  if (otcItems.length > 0) {
    try {
      const otcPayload = buildOTCPayload(
        { firstName, lastName, email, phone, address1, city, region, zip },
        otcItems
      );
      const otcRes = await fetch("/api/otc-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(otcPayload)
      });
      if (!otcRes.ok) {
        const otcBody = await otcRes.text();
        throw new Error(`OTC order request failed (${otcRes.status}): ${otcBody.slice(0, 300)}`);
      }
    } catch (err) {
      console.error("OTC order email failed:", err);
      // Non-blocking — PayFast payment still proceeds
    }
  }

  // Proceed to PayFast payment (covers the full cart total)
  const res = await fetch("/api/payfast", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      firstName,
      lastName,
      email,
      amount: total,
      cart,
      address1,
      city,
      region,
      zip,
      country,
      phone,
      orderId,
      userRegion: userCountry,
      promoCode: activeDiscount?.code || null
    })
  });

  const responseText = await res.text();
  let data;
  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = { error: responseText || "Empty server response" };
  }

  // 1. Check for data.fields and data.action
  if (!res.ok || !data.fields || !data.action) {
    console.error("Checkout failed:", { status: res.status, ...data });
    alert(`Checkout failed: ${data.error || "Please try again."}`);
    return;
  }

  // 2. Save order to local storage BEFORE submitting
  const orderRecord = {
    id: orderId,
    date: new Date().toISOString(),
    name: `${firstName} ${lastName}`,
    email,
    phone,
    address: `${address1}, ${city}, ${region}, ${zip}`,
    country,
    region: userCountry,
    items: cart.map(i => ({
      name: i.name,
      type: i.type || "",
      size: i.size,
      color: i.color,
      quantity: i.quantity,
      price: i.price,
      region: userCountry
    })),
    subtotal,
    discount: totalPercentOff > 0 ? `${Math.round(totalPercentOff * 100)}%` : null,
    total,
    status: "paid",
    fulfillment: [
      otcItems.length > 0 ? "OTC" : null,
      cart.some(i => i.fulfilledByPrintful) ? "Printful" : null,
      cart.some(i => i.fulfilledByPrintify) ? "Printify" : null,
      cart.some(i => i.fulfilledByMerchize) ? "Merchize" : null
    ].filter(Boolean).join(" + ") || "Unknown"
  };
  const existingOrders = JSON.parse(localStorage.getItem("lunaraOrders") || "[]");
  existingOrders.push(orderRecord);
  localStorage.setItem("lunaraOrders", JSON.stringify(existingOrders));

  incrementOrderCounter();

  // 3. Build and submit hidden form to PayFast
  const form = document.createElement("form");
  form.method = "POST";
  form.action = data.action;

  for (const [key, val] of Object.entries(data.fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = val;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
}

// ==========================
// 📦 LOAD PRODUCTS
// ==========================
async function loadProducts() {
  // Use localProducts only — correct names, images, SKUs.
  // International SKUs go to Printify at checkout via localProducts.variants.
  storeProducts = [...localProducts];
  displayProducts(storeProducts);
  updateCart();
}

// ==========================
// 🌙 SMART HEADER SCROLL
// ==========================
function initSmartHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > lastScrollY;
    const nearTop = currentScrollY < 140;

    if (currentScrollY > 25) header.classList.add("shrink");
    else header.classList.remove("shrink");

    if (nearTop) header.classList.remove("header-hidden");
    else if (scrollingDown) header.classList.add("header-hidden");
    else header.classList.remove("header-hidden");

    lastScrollY = Math.max(currentScrollY, 0);
  });
}

// ==========================
// 📋 FOOTER DETAILS FORM
// Pre-fills from saved profile and saves back when updated
// ==========================
function initFooterDetailsForm() {
  const saved = JSON.parse(localStorage.getItem("lunaraCustomerProfile") || "null");
  if (!saved) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
  set("footer-first-name", saved.firstName);
  set("footer-last-name",  saved.lastName);
  set("footer-email",      saved.email);
  set("footer-phone",      saved.phone);
  set("footer-address",    saved.address1);
  set("footer-city",       saved.city);
  set("footer-region",     saved.region);
  set("footer-zip",        saved.zip);
  set("footer-country",    saved.country);
}

window.saveFooterDetails = function() {
  const get = id => document.getElementById(id)?.value.trim() || "";
  const firstName = get("footer-first-name");
  const email     = get("footer-email");
  const errorEl   = document.getElementById("footer-details-error");
  const successEl = document.getElementById("footer-details-success");
  if (!firstName || !email) {
    if (errorEl) errorEl.classList.remove("hidden");
    return;
  }
  if (errorEl) errorEl.classList.add("hidden");
  const profile = {
    firstName, email,
    lastName:  get("footer-last-name"),
    phone:     get("footer-phone"),
    address1:  get("footer-address"),
    city:      get("footer-city"),
    region:    get("footer-region"),
    zip:       get("footer-zip"),
    country:   get("footer-country")
  };
  localStorage.setItem("lunaraCustomerProfile", JSON.stringify(profile));
  autoFillUserProfile();
  if (successEl) {
    successEl.classList.remove("hidden");
    setTimeout(() => successEl.classList.add("hidden"), 3000);
  }
};

// ==========================
// 🚀 INIT
// ==========================
function safeRun(label, fn) {
  try { return fn(); }
  catch (err) { console.error("Lunara startup step failed:", label, err); }
}

async function init() {
  safeRun("theme", initTheme);
  safeRun("menu collections", renderMenuCollections);
  safeRun("header", initSmartHeader);
  safeRun("tracking", trackPageView);
  try { await detectCountry(); } catch (err) { console.error("Country detect failed:", err); }
  safeRun("region", initRegionSelector);
  safeRun("autofill", autoFillUserProfile);
  safeRun("footer form", initFooterDetailsForm);
  safeRun("welcome gate + products", checkWelcomeGate);
  safeRun("email capture", initEmailCapture);
  safeRun("order counter", initOrderCounter);
  loadApprovedReviews();
}

// ==========================
// 👁️ PAGE VIEW TRACKING (real analytics — unique visitors, daily breakdown,
// referrers — visible only to you on the admin dashboard)
//
// Writes go straight from the browser to Supabase using the PUBLIC anon key
// (safe to expose — it's meant to be public) plus a Row Level Security policy
// that only allows INSERT, never SELECT. So a visitor's browser can log a
// view, but nothing browser-side — not even with this key — can ever read
// the data back. Only your admin dashboard can, via /api/admin (protected by
// your ADMIN_API_KEY, using the server-side service_role key).
//
// ⚠️ SETUP NEEDED (one-time, see the chat message for full steps):
//   1. Run the page_views table + RLS policy SQL in Supabase.
//   2. Paste your project's anon/public key below (Supabase dashboard →
//      Project Settings → API → "anon public" key — NOT the service_role key).
// ==========================
const SUPABASE_URL = "https://xuqagmrhrobnvxiqktgn.supabase.co";
const SUPABASE_ANON_KEY = "PASTE_YOUR_SUPABASE_ANON_PUBLIC_KEY_HERE";

function getVisitorId() {
  let id = localStorage.getItem("lunaraVisitorId");
  if (!id) {
    id = (crypto.randomUUID ? crypto.randomUUID() : `v-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    localStorage.setItem("lunaraVisitorId", id);
  }
  return id;
}

function trackPageView() {
  // Only record visits after the visitor presses Accept (POPIA / cookie policy)
  try { if (localStorage.getItem("lunaraCookieConsent") !== "accepted") return; } catch (e) { return; }
  if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.startsWith("PASTE_")) return; // not set up yet — skip quietly
  fetch(`${SUPABASE_URL}/rest/v1/page_views`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Prefer": "return=minimal"
    },
    body: JSON.stringify({
      visitor_id: getVisitorId(),
      path: location.pathname,
      referrer: document.referrer || null
    })
  }).catch(() => {});
}

init();

// ==========================
// 🌟 WELCOME GATE & DETAILS MODAL
// First-time visitors must fill in details before browsing.
// Returning visitors can update details via "Details" in the footer.
// Both use the same #details-modal-overlay in index.html.
// ==========================

function checkWelcomeGate() {
  const saved = localStorage.getItem("lunaraCustomerProfile");
  if (saved) {
    // Returning visitor — load store straight away
    loadProducts().then(() => { updateCart(); autoApplyPromoFromURL(); });
  } else {
    // First visit — details are NOT asked for on entry. They are collected at checkout.
    loadProducts().then(() => { updateCart(); autoApplyPromoFromURL(); });
  }
}

// Opens the details modal.
// Always shows the X close button — details are optional but encouraged.
// Also called before checkout if details are incomplete.
function openDetailsModal() {
  const overlay = document.getElementById("details-modal-overlay");
  if (!overlay) return;

  // Pre-fill with saved profile if returning visitor
  const saved = JSON.parse(localStorage.getItem("lunaraCustomerProfile") || "null");
  if (saved) {
    setModalField("modal-first-name", saved.firstName);
    setModalField("modal-last-name",  saved.lastName);
    setModalField("modal-email",      saved.email);
    setModalField("modal-phone",      saved.phone);
    setModalField("modal-address",    saved.address1);
    setModalField("modal-city",       saved.city);
    setModalField("modal-region",     saved.region);
    setModalField("modal-zip",        saved.zip);
    setModalField("modal-country",    saved.country);
  } else if (userCountry === "ZA") {
    setModalField("modal-country", "South Africa");
  }

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function setModalField(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.value = value;
}

function closeDetailsModal(event) {
  // If called from overlay click, only close if clicking the backdrop itself
  if (event && event.target !== document.getElementById("details-modal-overlay")) return;
  const overlay = document.getElementById("details-modal-overlay");
  if (!overlay) return;
  overlay.classList.remove("active");
  document.body.style.overflow = "";
  // If store hasn't loaded yet (first visit, skipped details), load it now
  const products = document.querySelector(".products");
  if (!products || products.children.length === 0) {
    loadProducts().then(() => updateCart());
  }
}

window.openDetailsModal = openDetailsModal;
window.closeDetailsModal = closeDetailsModal;

window.saveDetailsModal = function() {
  const firstName = document.getElementById("modal-first-name")?.value.trim();
  const lastName  = document.getElementById("modal-last-name")?.value.trim();
  const email     = document.getElementById("modal-email")?.value.trim();
  const phone     = document.getElementById("modal-phone")?.value.trim();
  const address1  = document.getElementById("modal-address")?.value.trim();
  const city      = document.getElementById("modal-city")?.value.trim();
  const region    = document.getElementById("modal-region")?.value.trim();
  const zip       = document.getElementById("modal-zip")?.value.trim();
  const country   = document.getElementById("modal-country")?.value.trim();
  const errorEl   = document.getElementById("modal-error");

  if (!firstName || !email) {
    if (errorEl) errorEl.classList.remove("hidden");
    return;
  }
  if (errorEl) errorEl.classList.add("hidden");

  const profile = { firstName, lastName, email, phone, address1, city, region, zip, country };
  localStorage.setItem("lunaraCustomerProfile", JSON.stringify(profile));

  // Sync to checkout form fields
  autoFillUserProfile();

  // Close modal
  const overlay = document.getElementById("details-modal-overlay");
  if (overlay) overlay.classList.remove("active");
  document.body.style.overflow = "";

  // If this was the first-visit gate, now load the store
  const products = document.querySelector(".products");
  if (!products || products.children.length === 0) {
    loadProducts().then(() => updateCart());
  }
};
window.setRegion = function(region) {
  localStorage.setItem("selectedRegion", region);
  userCountry = region;
  updateRegionUI(region);
  if (storeProducts.length > 0) displayProducts(storeProducts);
  updateCart();
  const dd = document.getElementById("regionDropdown");
  if (dd) dd.classList.add("hidden");
};

// ==========================
// 👆 IMAGE SWIPE (back/front toggle) + 🔍 TAP-TO-ZOOM
// ==========================
let _lastSwipeTime = 0;

function swapImage(wrap) {
  const img = wrap.querySelector("img.product-image");
  if (!img) return;
  const showing = wrap.dataset.showing;
  const hint = wrap.querySelector(".swipe-hint");
  if (showing === "back") {
    img.src = wrap.dataset.front;
    wrap.dataset.showing = "front";
    if (hint) hint.textContent = "← swipe";
  } else {
    img.src = wrap.dataset.back;
    wrap.dataset.showing = "back";
    if (hint) hint.textContent = "swipe →";
  }
  _syncZoomIfOpen(wrap);
}

// Desktop click — skip if a touch swipe/tap just fired (prevents double-fire on mobile)
document.addEventListener("click", function(e) {
  if (Date.now() - _lastSwipeTime < 500) return;
  const wrap = e.target.closest(".swipeable");
  if (!wrap) return;
  if (wrap.closest(".product-card")) return; // grid tap opens details instead of flipping
  if (e.target.closest("button, select, a")) return;
  swapImage(wrap);
});

// ---- Shared drag-follow logic, used for both the product card and the lightbox ----
function _attachSwipeDrag(root, { onCommit, getImg, getOtherSrc, getHint, allowZoomTap }) {
  let drag = null; // { startX, startY, axis, img, clone, width, wrap }

  root.addEventListener("touchstart", function(e) {
    const wrap = e.target.closest(".product-image-wrap");
    if (!wrap) return;
    const img = getImg(wrap);
    if (!img) return;
    drag = {
      wrap, img,
      startX: e.touches[0].clientX,
      startY: e.touches[0].clientY,
      axis: null,
      width: wrap.clientWidth,
      clone: null,
      dx: 0
    };
  }, { passive: true });

  root.addEventListener("touchmove", function(e) {
    if (!drag) return;
    const dx = e.touches[0].clientX - drag.startX;
    const dy = e.touches[0].clientY - drag.startY;

    if (drag.axis === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      } else {
        return;
      }
    }
    if (drag.axis !== "x" || !drag.wrap.classList.contains("swipeable")) return;

    e.preventDefault(); // lock out vertical scroll while dragging horizontally
    drag.dx = dx;

    if (!drag.clone) {
      const otherSrc = getOtherSrc(drag.wrap);
      if (!otherSrc) return;
      const clone = document.createElement("img");
      clone.src = otherSrc;
      clone.className = "swipe-clone";
      drag.wrap.appendChild(clone);
      drag.clone = clone;
      drag.img.style.transition = "none";
      clone.style.transition = "none";
    }
    const sign = dx < 0 ? -1 : 1;
    drag.img.style.transform = `translateX(${dx}px)`;
    drag.clone.style.transform = `translateX(${dx - sign * drag.width}px)`;
  }, { passive: false });

  root.addEventListener("touchend", function(e) {
    if (!drag) return;
    const d = drag; drag = null;

    if (d.axis === "x" && d.clone) {
      const threshold = d.width * 0.18;
      const committed = Math.abs(d.dx) > threshold;
      const sign = d.dx < 0 ? -1 : 1;
      d.img.style.transition = "transform 0.25s ease";
      d.clone.style.transition = "transform 0.25s ease";

      if (committed) {
        d.img.style.transform = `translateX(${sign * d.width}px)`;
        d.clone.style.transform = "translateX(0px)";
      } else {
        d.img.style.transform = "translateX(0px)";
        d.clone.style.transform = `translateX(${-sign * d.width}px)`;
      }

      setTimeout(() => {
        if (committed) {
          d.img.src = d.clone.src;
          onCommit(d.wrap);
        }
        d.img.style.transition = "";
        d.img.style.transform = "";
        d.clone.remove();
      }, 260);

      _lastSwipeTime = Date.now();
      e.preventDefault();
    } else if (d.axis === null && allowZoomTap) {
      // Small movement, no axis committed — treat as a tap.
      allowZoomTap(d.wrap);
      _lastSwipeTime = Date.now();
    }
  }, { passive: false });
}

function _flipHint(wrap) {
  wrap.dataset.showing = wrap.dataset.showing === "back" ? "front" : "back";
  const hint = wrap.querySelector(".swipe-hint");
  if (hint) hint.textContent = wrap.dataset.showing === "back" ? "swipe →" : "← swipe";
  _syncZoomIfOpen(wrap);
}

_attachSwipeDrag(document, {
  getImg: (wrap) => wrap.querySelector("img.product-image"),
  getOtherSrc: (wrap) => wrap.dataset.showing === "back" ? wrap.dataset.front : wrap.dataset.back,
  onCommit: _flipHint,
  // Tapping a product card opens its details (handled by the card's own click).
  // Only tapping inside the details view should zoom.
  allowZoomTap: (wrap) => { if (!wrap.closest(".product-card")) openZoom(wrap); }
});

// ==========================
// 🔍 TAP-TO-ZOOM LIGHTBOX
// ==========================
let _zoomWrap = null;

window.openZoom = function(wrap) {
  if (!wrap) return;
  _zoomWrap = wrap;
  const img = wrap.querySelector("img.product-image");
  const zoomImg = document.getElementById("zoom-img");
  const zoomHint = document.getElementById("zoom-hint");
  if (!img || !zoomImg) return;
  zoomImg.src = img.src;
  zoomImg.alt = img.alt || "";
  if (zoomHint) {
    if (wrap.classList.contains("swipeable")) {
      zoomHint.textContent = wrap.dataset.showing === "back" ? "swipe →" : "← swipe";
      zoomHint.classList.remove("hidden");
    } else {
      zoomHint.classList.add("hidden");
    }
  }
  document.getElementById("zoom-overlay").classList.add("active");
};

window.closeZoom = function() {
  document.getElementById("zoom-overlay").classList.remove("active");
  _zoomWrap = null;
};

function _syncZoomIfOpen(wrap) {
  if (_zoomWrap !== wrap) return;
  const img = wrap.querySelector("img.product-image");
  const zoomImg = document.getElementById("zoom-img");
  const zoomHint = document.getElementById("zoom-hint");
  if (img && zoomImg) zoomImg.src = img.src;
  if (zoomHint && wrap.classList.contains("swipeable")) {
    zoomHint.textContent = wrap.dataset.showing === "back" ? "swipe →" : "← swipe";
  }
}

// Swipe inside the lightbox itself, synced back to the underlying card
(function() {
  const box = document.querySelector("#zoom-overlay .zoom-box");
  if (!box) return;
  let zdrag = null;

  box.addEventListener("touchstart", function(e) {
    if (!_zoomWrap || !_zoomWrap.classList.contains("swipeable")) return;
    zdrag = { startX: e.touches[0].clientX, startY: e.touches[0].clientY, axis: null, width: box.clientWidth, clone: null, dx: 0 };
  }, { passive: true });

  box.addEventListener("touchmove", function(e) {
    if (!zdrag) return;
    const img = document.getElementById("zoom-img");
    const dx = e.touches[0].clientX - zdrag.startX;
    const dy = e.touches[0].clientY - zdrag.startY;
    if (zdrag.axis === null) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) zdrag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      else return;
    }
    if (zdrag.axis !== "x") return;
    e.preventDefault();
    zdrag.dx = dx;
    if (!zdrag.clone) {
      const otherSrc = _zoomWrap.dataset.showing === "back" ? _zoomWrap.dataset.front : _zoomWrap.dataset.back;
      if (!otherSrc) return;
      const clone = document.createElement("img");
      clone.src = otherSrc;
      clone.className = "swipe-clone";
      box.appendChild(clone);
      zdrag.clone = clone;
      img.style.transition = "none";
      clone.style.transition = "none";
    }
    const sign = dx < 0 ? -1 : 1;
    img.style.transform = `translateX(${dx}px)`;
    zdrag.clone.style.transform = `translateX(${dx - sign * zdrag.width}px)`;
  }, { passive: false });

  box.addEventListener("touchend", function(e) {
    if (!zdrag) return;
    const d = zdrag; zdrag = null;
    if (d.axis !== "x" || !d.clone) return;
    const img = document.getElementById("zoom-img");
    const threshold = d.width * 0.18;
    const committed = Math.abs(d.dx) > threshold;
    const sign = d.dx < 0 ? -1 : 1;
    img.style.transition = "transform 0.25s ease";
    d.clone.style.transition = "transform 0.25s ease";
    if (committed) {
      img.style.transform = `translateX(${sign * d.width}px)`;
      d.clone.style.transform = "translateX(0px)";
    } else {
      img.style.transform = "translateX(0px)";
      d.clone.style.transform = `translateX(${-sign * d.width}px)`;
    }
    setTimeout(() => {
      if (committed && _zoomWrap) swapImage(_zoomWrap); // updates card + re-syncs this lightbox image
      img.style.transition = "";
      img.style.transform = "";
      d.clone.remove();
    }, 260);
    e.preventDefault();
  }, { passive: false });
})();

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeZoom();
});

// ==========================
// 🖼️ LOOKBOOK — auto-advance every 5 s (loops), tap to browse a category
// ==========================
const LB_TYPE_LABELS = { hoodie: "Hoodies", sweatshirt: "Sweatshirts", tshirt: "T-Shirts", sweatpants: "Sweatpants" };
let lbTimer = null;
let lbIndex = 0;
let lbPausedUntil = 0;

function initLookbook() {
  const track = document.getElementById("lookbook-track");
  if (!track || track.dataset.ready) return;
  track.dataset.ready = "1";
  const slides = Array.from(track.querySelectorAll(".lookbook-slide--img"));
  if (!slides.length) return;
  const dots = document.getElementById("lookbook-dots");
  if (dots) dots.innerHTML = slides.map((_, i) => `<span class="lb-dot${i === 0 ? " active" : ""}"></span>`).join("");

  const offsetOf = (i) => slides[i].offsetLeft - slides[0].offsetLeft;
  const markDot = (i) => {
    if (!dots) return;
    Array.from(dots.children).forEach((d, j) => d.classList.toggle("active", j === i));
  };
  const goTo = (i) => {
    lbIndex = i;
    track.scrollTo({ left: offsetOf(i), behavior: "smooth" });
    markDot(i);
  };

  slides.forEach((slide) => {
    slide.addEventListener("click", () => openLookbookViewer(slide.dataset.type));
  });

  // Keep the index in step with manual swipes
  track.addEventListener("scroll", () => {
    let best = 0, dist = Infinity;
    slides.forEach((_, i) => {
      const d = Math.abs(offsetOf(i) - track.scrollLeft);
      if (d < dist) { dist = d; best = i; }
    });
    if (best !== lbIndex) { lbIndex = best; markDot(best); }
  }, { passive: true });

  // Pause auto-advance for 8 s whenever the visitor touches or hovers
  const pause = () => { lbPausedUntil = Date.now() + 8000; };
  track.addEventListener("pointerdown", pause, { passive: true });
  track.addEventListener("mouseenter", pause);

  if (lbTimer) clearInterval(lbTimer);
  lbTimer = setInterval(() => {
    if (document.hidden || Date.now() < lbPausedUntil) return;
    goTo((lbIndex + 1) % slides.length); // loops back to the first slide (hoodies)
  }, 5000);
}

window.openLookbookViewer = function (type) {
  const viewer = document.getElementById("lookbook-viewer");
  const grid = document.getElementById("lb-viewer-grid");
  const title = document.getElementById("lb-viewer-title");
  if (!viewer || !grid) return;
  if (title) title.textContent = LB_TYPE_LABELS[type] || "Collection";
  const items = storeProducts
    .map((p, i) => ({ p, i }))
    .filter(o => String(o.p.type || "").toLowerCase() === type);
  grid.innerHTML = items.length
    ? items.map(o => buildMiniProductCard(o.p, o.i, favorites.includes(o.p.id))).join("")
    : '<p class="empty-state">Coming soon.</p>';
  viewer.classList.add("active");
  document.body.style.overflow = "hidden";
};

window.flipCard = function (btn) {
  const wrap = btn.closest(".product-image-wrap");
  if (wrap) swapImage(wrap);
};

window.openCollectionViewer = function (name) {
  closeMenu();
  const page = document.getElementById("collection-page");
  if (!page) return;
  const items = storeProducts.map((p, i) => ({ p, i })).filter(o => o.p.collection === name);
  let body;
  if (!items.length) {
    body = '<p class="empty-state">Coming soon.</p>';
  } else {
    const order = [];
    const byGroup = {};
    items.forEach(o => {
      const g = o.p.group || "Other";
      if (!byGroup[g]) { byGroup[g] = []; order.push(g); }
      byGroup[g].push(o);
    });
    body = order.map(g => `
      <h3 class="cp-group-title">${g}</h3>
      <div class="products">${byGroup[g].map(o => buildMiniProductCard(o.p, o.i, favorites.includes(o.p.id))).join("")}</div>`).join("");
  }
  page.innerHTML = `
    <div class="cp-top">
      <button type="button" class="cp-back" onclick="closeCollectionPage()">← Back</button>
      <h2 class="cp-title">${name}</h2>
    </div>${body}`;
  page.hidden = false;
  document.body.classList.add("view-collection");
  page.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.closeCollectionPage = function () {
  const page = document.getElementById("collection-page");
  if (page) { page.hidden = true; page.innerHTML = ""; }
  document.body.classList.remove("view-collection");
};

function renderMenuCollections() {
  const box = document.getElementById("menu-collections");
  if (!box || typeof LUNARA_COLLECTIONS === "undefined") return;
  const strip = document.getElementById("collection-strip");
  if (strip && typeof LUNARA_COLLECTIONS !== "undefined") {
    strip.innerHTML = LUNARA_COLLECTIONS.map(c =>
      c.collectionName === "Nova"
        ? `<button type="button" class="cs-pill" onclick="closeCollectionPage();window.scrollTo({top:0,behavior:'smooth'})">Nova</button>`
        : `<button type="button" class="cs-pill" onclick="openCollectionViewer('${c.collectionName.replace(/'/g, "\\'")}')">${c.collectionName}</button>`
    ).join("");
  }
  box.innerHTML = LUNARA_COLLECTIONS.map(c =>
    c.collectionName === "Nova"
      ? `<button class="menu-filter-btn" onclick="closeCollectionPage();closeMenu();window.scrollTo({top:0,behavior:'smooth'})">Nova</button>`
      : `<button class="menu-filter-btn" onclick="openCollectionViewer('${c.collectionName.replace(/'/g, "\\'")}')">${c.collectionName}</button>`
  ).join("");
}

window.closeLookbookViewer = function () {
  document.getElementById("lookbook-viewer")?.classList.remove("active");
  document.body.style.overflow = "";
};

// ==========================
// 🗂️ COLLECTION FILTER (used by the ☰ menu)
// ==========================
window.filterCollection = function (name) {
  document.querySelectorAll(".products .product-card").forEach(function (card) {
    var c = card.getAttribute("data-collection") || "";
    card.style.display = (name === "all" || c === name) ? "" : "none";
  });
  document.querySelectorAll(".product-section").forEach(function (sec) {
    var any = Array.prototype.some.call(sec.querySelectorAll(".product-card"), function (c) { return c.style.display !== "none"; });
    sec.style.display = any ? "" : "none";
  });
  closeMenu();
  var first = document.querySelector(".product-section");
  if (first) first.scrollIntoView({ behavior: "smooth", block: "start" });
};


function escapeHtml(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function loadApprovedReviews() {
  if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.startsWith("PASTE_")) { renderReviewsSection(); return; }
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews?approved=eq.true&select=product_id,product_name,name,rating,comment,created_at&order=created_at.desc`, {
      headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": `Bearer ${SUPABASE_ANON_KEY}` }
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    approvedReviews = await res.json();
  } catch (err) {
    console.error("Could not load reviews:", err);
  }
  renderReviewsSection();
  if (storeProducts.length) displayProducts(storeProducts);
}

function renderReviewsSection() {
  const list = document.getElementById("reviews-list");
  const select = document.getElementById("rv-product");
  if (list) {
    list.innerHTML = approvedReviews.length
      ? approvedReviews.map(r => `
          <div class="rv-card">
            <p class="rv-meta"><strong>${escapeHtml(r.name)}</strong> · ${escapeHtml(r.product_name || "")}</p>
            <p class="rv-stars">${"★".repeat(Number(r.rating))}${"☆".repeat(5 - Number(r.rating))}</p>
            <p class="rv-text">${escapeHtml(r.comment)}</p>
          </div>`).join("")
      : '<p class="empty-state">No reviews have been published yet. Be the first to leave one below.</p>';
  }
  if (select && !select.options.length) {
    const seen = new Set();
    select.innerHTML = '<option value="">Choose a product…</option>' + storeProducts
      .filter(p => { if (seen.has(p.id)) return false; seen.add(p.id); return true; })
      .map(p => `<option value="${escapeHtml(p.id)}" data-name="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join("");
  }
}

window.submitReview = async function (e) {
  e.preventDefault();
  const msg = document.getElementById("rv-msg");
  const sel = document.getElementById("rv-product");
  const opt = sel.options[sel.selectedIndex];
  const name = document.getElementById("rv-name").value.trim();
  const rating = Number(document.getElementById("rv-rating").value);
  const comment = document.getElementById("rv-comment").value.trim();
  if (!sel.value || !name || !comment) { msg.textContent = "Please fill in all the fields."; return; }
  if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.startsWith("PASTE_")) { msg.textContent = "Reviews are not switched on yet. Please try again later."; return; }
  msg.textContent = "Sending…";
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "apikey": SUPABASE_ANON_KEY, "Authorization": `Bearer ${SUPABASE_ANON_KEY}`, "Prefer": "return=minimal" },
      body: JSON.stringify({ product_id: sel.value, product_name: opt.dataset.name || "", name: name.slice(0, 40), rating, comment: comment.slice(0, 600), approved: false })
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    e.target.reset();
    msg.textContent = "Thank you! Your review will appear once we have checked it.";
  } catch (err) {
    console.error("Review submit failed:", err);
    msg.textContent = "Sorry, your review could not be sent. Please try again.";
  }
};

// ==========================
// ☰ SIDE MENU (categories + theme + ambassador)
// ==========================
window.openMenu = function() {
  document.getElementById("menu-panel")?.classList.add("open");
  document.getElementById("menu-overlay")?.classList.add("active");
};
window.closeMenu = function() {
  document.getElementById("menu-panel")?.classList.remove("open");
  document.getElementById("menu-overlay")?.classList.remove("active");
};

// ==========================
// 🌗 LIGHT / DARK THEME
// ==========================
window.setTheme = function(theme) {
  const t = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("lunaraTheme", t);
  document.getElementById("theme-dark-btn")?.classList.toggle("active", t === "dark");
  document.getElementById("theme-light-btn")?.classList.toggle("active", t === "light");
};

function initTheme() {
  const saved = localStorage.getItem("lunaraTheme") || "dark";
  setTheme(saved);
}

// ==========================
// ✦ BRAND AMBASSADOR MODAL
// ==========================
window.openAmbassadorModal = function() {
  closeMenu();
  document.getElementById("ambassador-modal-overlay")?.classList.add("active");
};
window.closeAmbassadorModal = function(e) {
  if (e && e.target !== document.getElementById("ambassador-modal-overlay")) return;
  document.getElementById("ambassador-modal-overlay")?.classList.remove("active");
};

// ==========================
// 🌍 CUSTOMS MODAL
// ==========================
window.openCustomsModal = function() {
  const overlay = document.getElementById("customs-modal-overlay");
  if (overlay) overlay.classList.add("active");
};

window.closeCustomsModal = function(e) {
  if (e && e.target !== document.getElementById("customs-modal-overlay")) return;
  const overlay = document.getElementById("customs-modal-overlay");
  if (overlay) overlay.classList.remove("active");
};
// Allow the button to close it directly
document.addEventListener("click", function(e) {
  if (e.target && e.target.closest("#customs-modal-overlay .checkout-btn")) {
    const overlay = document.getElementById("customs-modal-overlay");
    if (overlay) overlay.classList.remove("active");
  }
});

// ── Footer dropdowns (Details / Terms / Shipping Times) — click to open, ──
// stays open until tapped again or tapped outside. Replaces old hover
// behavior, which closed the moment the mouse moved even slightly.
function toggleFooterDropdown(button) {
  const dropdown = button.closest(".footer-dropdown");
  const isOpen = dropdown.classList.contains("active");

  // Close any other open dropdown first, so only one is open at a time
  document.querySelectorAll(".footer-dropdown.active").forEach(d => d.classList.remove("active"));

  if (!isOpen) dropdown.classList.add("active");
}

document.addEventListener("click", function (e) {
  const openDropdown = document.querySelector(".footer-dropdown.active");
  if (!openDropdown) return;
  const content = openDropdown.querySelector(".footer-dropdown-content");
  const button = openDropdown.querySelector(".footer-dropbtn");
  if ((content && content.contains(e.target)) || (button && button.contains(e.target))) return;
  openDropdown.classList.remove("active");
});

// ── EXTRA STYLES (card layout), added here so only script.js needs uploading ──
(function addExtraStyles() {
  const css = "/* ===== PRODUCT CARDS: photo on top, name and price below, Add to cart button ===== */\n.product-card.pc-below { aspect-ratio: auto; display: flex; flex-direction: column; }\n.product-card.pc-below .product-image-wrap { position: relative; inset: auto; aspect-ratio: 1 / 1; }\n.pc-below .product-info-mini { position: static; background: none; padding: 10px 12px 12px; }\n.pc-below .mini-name { color: var(--text); white-space: normal; font-size: 14px; line-height: 1.3; margin-bottom: 4px; }\n.pc-below .mini-meta-row .product-price { color: var(--accent-2); }\n.pc-add { width: 100%; margin-top: 10px; padding: 9px; border-radius: 999px; border: none; cursor: pointer; font-weight: 600; font-size: 13px; background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; }\n.pc-add.notify { background: var(--panel-2); color: var(--text); border: 1px solid var(--accent); }\n/* Round cart button on cards */\n.pc-cart { width: 40px; height: 40px; border-radius: 50%; border: none; cursor: pointer; margin: 8px 0 0 auto; display: flex; align-items: center; justify-content: center; font-size: 18px; background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; }\n.pc-below .mini-meta-row { align-items: center; }\n/* Collection row under the shipping strip */\n.collection-strip { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; padding: 16px 16px 8px; }\n.cs-pill { padding: 9px 18px; border-radius: 999px; border: 1px solid var(--accent); background: var(--panel-2); color: var(--text); font-weight: 600; font-size: 14px; cursor: pointer; margin: 0; }\n.cs-pill:hover { background: var(--accent); color: #fff; }\n\n/* Collection open: hide the Nova/home product sections */\nbody.view-collection .product-section { display: none !important; }\n\n/* Flip button and swipe on card photos */\n.product-card .product-image-wrap.swipeable { touch-action: pan-y; cursor: pointer; }\n.card-flip { position: absolute; top: 8px; left: 8px; z-index: 3; height: 28px; padding: 0 10px; border-radius: 999px; border: none; cursor: pointer; background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; }\n";
  const tag = document.createElement("style");
  tag.id = "extra-styles";
  tag.textContent = css;
  document.head.appendChild(tag);
})();

// Tapping a card (but not its buttons) opens the product, including inside collection pages
let __lastPointerType = "mouse";
document.addEventListener("pointerdown", function (e) { __lastPointerType = e.pointerType || "mouse"; }, true);

document.addEventListener("click", function (e) {
  const card = e.target.closest(".product-card");
  if (!card || e.target.closest("button")) return;
  const wrap = e.target.closest(".product-image-wrap.swipeable");
  if (wrap && __lastPointerType === "mouse") { swapImage(wrap); return; } // laptop: click the photo to flip
  const idx = Number(card.dataset.index);
  if (!Number.isNaN(idx)) openProductDetail(idx);
});
