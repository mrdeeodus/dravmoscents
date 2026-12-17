/* =========================================================
   DRAVMO SCENTS — site script
   ========================================================= */

/* ▼▼▼ EDIT THIS: your WhatsApp number in international format,
   digits only, no "+" or spaces — e.g. "2348012345678".
   Leave empty and links will open WhatsApp so customers pick a chat. */
const WHATSAPP_NUMBER = "2348032155388";

/* ▼▼▼ EDIT THIS: products. Add a price like "₦25,000" or leave "" to show
   "Price on request". `tag` is optional — leave "" for none. */
const PRODUCTS = [
  // ---- Perfume oils ----
  { name: "Oud Al Anwar", cat: "perfume", label: "Perfume Oil", tag: "",
    notes: "Deep, warm oud with a regal finish.", img: "p-oud.webp", price: "" },
  { name: "Empress", cat: "perfume", label: "Perfume Oil", tag: "For Her",
    notes: "Graceful, feminine and unforgettable.", img: "p-empress.webp", price: "" },
  { name: "Royalty", cat: "perfume", label: "Perfume Oil", tag: "",
    notes: "Rich, opulent and smooth.", img: "p-royalty.webp", price: "" },
  { name: "Classic Man", cat: "perfume", label: "Perfume Oil", tag: "For Him",
    notes: "Timeless, confident and polished.", img: "p-classic.webp", price: "" },
  { name: "Deep Crush", cat: "perfume", label: "Perfume Oil", tag: "",
    notes: "Sweet, magnetic and irresistible.", img: "p-deepcrush.webp", price: "" },

  // ---- Humra (notes taken from the bottle labels) ----
  { name: "Zainab", cat: "humra", label: "Humra · 50ml", tag: "",
    notes: "Rich · Warm · Elegant", img: "humra-zainab.webp", price: "" },
  { name: "Milk Humra", cat: "humra", label: "Humra · 50ml", tag: "",
    notes: "Soft · Creamy · Comforting", img: "humra-milk.webp", price: "" },
  { name: "Dhufr Humra", cat: "humra", label: "Humra · 50ml", tag: "",
    notes: "Pure · Classy · Soothing", img: "humra-dhufr.webp", price: "" },
  { name: "Yerwa", cat: "humra", label: "Humra · 50ml", tag: "",
    notes: "Fresh · Floral · Refreshing", img: "humra-yerwa.webp", price: "" },
];

/* ---------- WhatsApp links ---------- */
function waLink(message) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

function wireWhatsApp(root = document) {
  root.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = waLink(el.dataset.wa);
    el.target = "_blank";
    el.rel = "noopener";
  });
}

/* ---------- Products ---------- */
function cardHTML(p) {
  const msg = `Hello Dravmo Scents! I'd like to order: ${p.name} (${p.label}). Please share price & availability.`;
  return `
    <article class="card" data-cat="${p.cat}">
      <a class="card__media" href="#" data-wa="${msg.replace(/"/g, "&quot;")}" aria-label="Order ${p.name} on WhatsApp">
        <img src="assets/img/${p.img}" alt="${p.name} by Dravmo Scents" loading="lazy" width="640" height="800">
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}
        <span class="card__quick"><svg class="ico"><use href="#i-wa"/></svg>Order on WhatsApp</span>
      </a>
      <div class="card__body">
        <p class="card__cat">${p.label}</p>
        <h3 class="card__name">${p.name}</h3>
        <p class="card__notes">${p.notes}</p>
        ${p.price ? `<p class="card__price">${p.price}</p>` : ""}
        <a class="card__order" href="#" data-wa="${msg.replace(/"/g, "&quot;")}">
          <svg class="ico"><use href="#i-wa"/></svg>Order
        </a>
      </div>
    </article>`;
}

const PROMO_TILE = `
  <a class="card card--promo" href="#" data-cat="all" data-wa="Hello Dravmo Scents! I'd like to build a gift box.">
    <span class="card--promo__inner">
      <img src="assets/img/logo.svg" alt="" width="44" height="44">
      <span class="card--promo__eyebrow">Gift Box</span>
      <strong>Build your<br><em>gift set</em></strong>
      <span class="card--promo__text">Pick any three scents — we'll pack them in a ribboned keepsake box.</span>
      <span class="card--promo__cta"><svg class="ico"><use href="#i-wa"/></svg>Start order</span>
    </span>
  </a>`;

function renderProducts() {
  const grid = document.getElementById("products");
  grid.innerHTML = PRODUCTS.map(cardHTML).join("") + PROMO_TILE;
  wireWhatsApp(grid);
}

function setupFilters() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const f = tab.dataset.filter;
      tabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", t === tab);
      });
      document.querySelectorAll("#products .card").forEach((card) => {
        const show = f === "all" || card.dataset.cat === f || card.dataset.cat === "all";
        card.hidden = !show;
      });
    });
  });
}

/* ---------- Theme ---------- */
function setupTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const label = btn.querySelector(".theme-toggle__label");
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (t) => {
    root.setAttribute("data-theme", t);
    label.textContent = t === "ivory" ? "Emerald" : "Ivory";
    btn.setAttribute("aria-label", `Switch to ${t === "ivory" ? "emerald & gold" : "white & gold"} theme`);
    meta.setAttribute("content", t === "ivory" ? "#FBF8F1" : "#062A20");
  };

  let current = root.getAttribute("data-theme") || "ivory";
  apply(current);

  btn.addEventListener("click", () => {
    current = current === "ivory" ? "emerald" : "ivory";
    root.classList.add("theme-fade");
    apply(current);
    try { localStorage.setItem("dravmo-theme", current); } catch (e) {}
    setTimeout(() => root.classList.remove("theme-fade"), 600);
  });
}

/* ---------- Mobile nav ---------- */
function setupNav() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const toggle = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  };
  burger.addEventListener("click", () => toggle(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
}

/* ---------- Reveal on scroll + autoplay videos ---------- */
function setupObservers() {
  if (location.search.includes("static")) { document.documentElement.classList.add("is-static"); document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in")); }
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  const vids = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll(".reel video").forEach((v) => vids.observe(v));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  wireWhatsApp();
  setupFilters();
  setupTheme();
  setupNav();
  setupObservers();
  document.getElementById("year").textContent = new Date().getFullYear();
});
