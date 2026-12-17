/* =========================================================
   DRAVMO SCENTS — site script
   ========================================================= */

/* ▼▼▼ EDIT THIS: your WhatsApp number in international format,
   digits only, no "+" or spaces — e.g. "2348012345678".
   Leave empty and links will open WhatsApp so customers pick a chat. */
const WHATSAPP_NUMBER = "2348032155388";

/* ▼▼▼ EDIT THIS: products. Add a price like "₦25,000" or leave "" to show
   "Price on request". `pos` controls which part of the photo is shown, `zoom` how close it crops in. */
const PRODUCTS = [
  // ---- Perfume oils ----
  { name: "Oud Al Anwar", cat: "perfume", label: "Perfume Oil", tag: "Bestseller",
    notes: "Deep, smoky oud wrapped in warm amber — a regal scent that commands the room.",
    img: "trio-petals.webp", pos: "22% 35%", price: "", zoom: 1.9 },
  { name: "Empress", cat: "perfume", label: "Perfume Oil", tag: "For Her",
    notes: "Soft florals and golden musk — graceful, feminine and unforgettable.",
    img: "lineup-gold.webp", pos: "12% 78%", price: "", zoom: 1.9 },
  { name: "Royalty", cat: "perfume", label: "Perfume Oil", tag: "Signature",
    notes: "Rich, opulent and smooth — made for the moments you want to be remembered.",
    img: "trio-petals.webp", pos: "50% 92%", price: "", zoom: 1.9 },
  { name: "Classic Man", cat: "perfume", label: "Perfume Oil", tag: "For Him",
    notes: "Timeless woods and spice — confident, polished and effortlessly masculine.",
    img: "gift-noir.webp", pos: "12% 92%", price: "", zoom: 2.0 },
  { name: "Deep Crush", cat: "perfume", label: "Perfume Oil", tag: "New",
    notes: "A sweet, magnetic blend that draws people closer. Irresistible by design.",
    img: "gift-thankyou.webp", pos: "88% 78%", price: "", zoom: 2.0 },

  // ---- Humra ----
  { name: "Zainab", cat: "humra", label: "Humra · 50ml", tag: "Humra",
    notes: "Rich · Warm · Elegant",
    img: "humra-zainab.webp", pos: "50% 50%", price: "" },
  { name: "Milk Humra", cat: "humra", label: "Humra · 50ml", tag: "Humra",
    notes: "Soft · Creamy · Comforting",
    img: "humra-milk.webp", pos: "50% 50%", price: "" },
  { name: "Dhufr Humra", cat: "humra", label: "Humra · 50ml", tag: "Humra",
    notes: "Pure · Classy · Soothing",
    img: "humra-dhufr.webp", pos: "50% 50%", price: "" },
  { name: "Yerwa", cat: "humra", label: "Humra · 50ml", tag: "Humra",
    notes: "Fresh · Floral · Refreshing",
    img: "humra-yerwa.webp", pos: "50% 50%", price: "" },

  // ---- Incense & home ----
  { name: "Aura Halut", cat: "home", label: "Turaren Wuta", tag: "Incense",
    notes: "A warm, resinous incense that lingers beautifully through the home.",
    img: "home-trio.webp", pos: "15% 30%", price: "", zoom: 1.7 },
  { name: "Euphoria Sandal Balls", cat: "home", label: "Turaren Wuta", tag: "Incense",
    notes: "Hand-rolled sandalwood balls — creamy, calming and long-burning.",
    img: "home-trio.webp", pos: "15% 72%", price: "", zoom: 1.7 },
  { name: "Scented Harmony", cat: "home", label: "Room & Linen Mist", tag: "Mist",
    notes: "A golden mist for rooms, curtains and fabrics. Your signature, everywhere.",
    img: "home-trio.webp", pos: "88% 55%", price: "", zoom: 1.5 },
  { name: "Luban Incense", cat: "home", label: "Turaren Wuta", tag: "Incense",
    notes: "Pure frankincense — cleansing, spiritual and deeply aromatic.",
    img: "incense-box.webp", pos: "72% 82%", price: "", zoom: 2.0 },
  { name: "Sandal Sticks", cat: "home", label: "Turaren Wuta", tag: "Incense",
    notes: "Classic sandalwood sticks for a soft, elegant atmosphere.",
    img: "incense-box.webp", pos: "28% 82%", price: "", zoom: 2.0 },
  { name: "Farce & Sandal Flake", cat: "home", label: "Turaren Wuta", tag: "Incense",
    notes: "Two rich blends for festive gatherings and everyday luxury.",
    img: "incense-box.webp", pos: "45% 52%", price: "", zoom: 1.9 },

  // ---- Gift sets ----
  { name: "Signature Gift Box", cat: "gift", label: "Gift Set · 3 Oils", tag: "Gift",
    notes: "Classic Man, Oud Al Anwar & Royalty in a ribboned keepsake box with thank-you card.",
    img: "gift-noir.webp", pos: "50% 40%", price: "" },
  { name: "The Thank-You Box", cat: "gift", label: "Gift Set · 3 Oils", tag: "Gift",
    notes: "Three oils of your choice nestled in gold, with a heartfelt note inside.",
    img: "gift-thankyou.webp", pos: "50% 50%", price: "" },
  { name: "Humra Gift Box", cat: "gift humra", label: "Gift Set · 4 Humra", tag: "Gift",
    notes: "Zainab, Milk Humra, Dhufr Humra & Yerwa — the essence of memories.",
    img: "humra-box.webp", pos: "30% 50%", price: "" },
  { name: "Incense Collection Box", cat: "gift home", label: "Gift Set · 6 Jars", tag: "Gift",
    notes: "Aura Halut, Euphoria, Farce, Sandal Flake, Sandal Sticks & Luban.",
    img: "incense-box.webp", pos: "50% 35%", price: "" },
  { name: "The Noir Edition", cat: "gift perfume", label: "Gift Set · 5 Oils", tag: "Limited",
    notes: "Five signatures in black-label bottles with our gold shopping bag.",
    img: "lineup-noir.webp", pos: "40% 70%", price: "" },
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
function renderProducts() {
  const grid = document.getElementById("products");
  grid.innerHTML = PRODUCTS.map((p) => {
    const msg = `Hello Dravmo Scents! I'd like to order: ${p.name} (${p.label}). Please share price & availability.`;
    return `
      <article class="card reveal" data-cat="${p.cat}">
        <div class="card__media">
          <img src="assets/img/${p.img}" alt="${p.name} by Dravmo Scents" loading="lazy" style="object-position:${p.pos};transform-origin:${p.pos};--z:${p.zoom || 1}">
          <span class="card__tag">${p.tag}</span>
        </div>
        <div class="card__body">
          <p class="card__cat">${p.label}</p>
          <h3 class="card__name">${p.name}</h3>
          <p class="card__notes">${p.notes}</p>
          <div class="card__foot">
            <span class="card__price">${p.price || "Price on request"}</span>
            <a class="card__order" href="#" data-wa="${msg.replace(/"/g, "&quot;")}">
              <svg class="ico"><use href="#i-wa"/></svg>Order
            </a>
          </div>
        </div>
      </article>`;
  }).join("");
  wireWhatsApp(grid);
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });
      document.querySelectorAll(".card").forEach((card) => {
        const show = f === "all" || card.dataset.cat.split(" ").includes(f);
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-in");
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
