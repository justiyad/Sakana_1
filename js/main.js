/* ==========================================================================
   Sakana — shared site script
   - Theme toggle (light/dark, remembered in localStorage)
   - Mobile navigation
   - Listing card rendering
   - Home page: featured + new listings, search form
   - Listings page: search, filters, sort (state kept in the URL)
   - Contact page: form validation
   ========================================================================== */

/* ---------- Icons ---------- */
const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/><path d="M10 21v-3h4v3"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V6M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/></svg>',
  bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z"/><path d="M6 12V5a2 2 0 0 1 3.5-1.3"/><path d="M7 19l-1 2M17 19l1 2"/></svg>',
  area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-US");

const t = (key, vars) => I18N.t(key, vars);
const onLangChange = (fn) => document.addEventListener("langchange", fn);

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Theme ---------- */
function initTheme() {
  const btn = $(".theme-toggle");
  if (!btn) return;
  const update = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    btn.setAttribute("aria-label", dark ? t("themeToLight") : t("themeToDark"));
  };
  update();
  onLangChange(update);
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    update();
  });
}

/* ---------- Mobile nav ---------- */
function initNav() {
  const toggle = $(".menu-toggle");
  const nav = $(".nav");
  if (!toggle || !nav) return;
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
  };
  setOpen(false);
  onLangChange(() => setOpen(nav.classList.contains("open")));
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  window.addEventListener("resize", () => { if (window.innerWidth > 860) setOpen(false); });
}

/* ---------- Cards ---------- */
/* Title, address and city in the current language (falls back to English) */
function localText(l) {
  const ar = I18N.lang === "ar" && l.ar ? l.ar : {};
  return { title: ar.title || l.title, address: ar.address || l.address, city: ar.city || l.city };
}

function cardHTML(l) {
  const txt = localText(l);
  const sep = I18N.lang === "ar" ? "، " : ", ";
  const priceSuffix = l.purpose === "rent" ? ` <small>${t("perMonth")}</small>` : "";
  const media = l.type === "commercial" ? ICONS.building : ICONS.home;
  const beds = l.beds > 0 ? `<span>${ICONS.bed}${t("beds", { n: l.beds })}</span>` : "";
  return `
    <article class="card">
      <div class="card-media" role="img" aria-label="${escapeHTML(t("photoOf", { title: txt.title }))}">
        ${media}
        <div class="badges">
          <span class="badge badge--accent">${l.purpose === "rent" ? t("forRent") : t("forSale")}</span>
          <span class="badge">${I18N.category(l.category)}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-price"><bdi>${money.format(l.price)}</bdi>${priceSuffix}</div>
        <h3 class="card-title">${escapeHTML(txt.title)}</h3>
        <div class="card-location">${ICONS.pin}${escapeHTML(txt.address)}${sep}${escapeHTML(txt.city)}</div>
        <div class="card-meta">
          ${beds}
          <span>${ICONS.bath}${t("baths", { n: l.baths })}</span>
          <span>${ICONS.area}${t("sqft", { n: num.format(l.area) })}</span>
        </div>
      </div>
    </article>`;
}

function renderCards(container, listings) {
  container.innerHTML = listings.map(cardHTML).join("");
}

/* ---------- Home page ---------- */
function initHome() {
  const featured = $("#featured-grid");
  const recent = $("#new-grid");
  if (!featured && !recent) return;
  const render = () => {
    if (featured) renderCards(featured, LISTINGS.filter((l) => l.featured).slice(0, 3));
    if (recent) {
      const newest = [...LISTINGS].sort((a, b) => b.listed.localeCompare(a.listed)).slice(0, 6);
      renderCards(recent, newest);
    }
  };
  render();
  onLangChange(render);
  // The home search form submits to listings.html with GET params, so no JS is needed for it.
}

/* ---------- Listings page ---------- */
const DEFAULT_FILTERS = { q: "", purpose: "any", type: "any", category: [], minPrice: "", maxPrice: "", beds: "any", sort: "newest" };

function readFiltersFromURL() {
  const p = new URLSearchParams(location.search);
  return {
    q: p.get("q") || "",
    purpose: p.get("purpose") || "any",
    type: p.get("type") || "any",
    category: p.getAll("category"),
    minPrice: p.get("minPrice") || "",
    maxPrice: p.get("maxPrice") || "",
    beds: p.get("beds") || "any",
    sort: p.get("sort") || "newest"
  };
}

function writeFiltersToURL(f) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.purpose !== "any") p.set("purpose", f.purpose);
  if (f.type !== "any") p.set("type", f.type);
  f.category.forEach((c) => p.append("category", c));
  if (f.minPrice) p.set("minPrice", f.minPrice);
  if (f.maxPrice) p.set("maxPrice", f.maxPrice);
  if (f.beds !== "any") p.set("beds", f.beds);
  if (f.sort !== "newest") p.set("sort", f.sort);
  const qs = p.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

function applyFilters(f) {
  const q = f.q.trim().toLowerCase();
  const min = f.minPrice === "" ? -Infinity : Number(f.minPrice);
  const max = f.maxPrice === "" ? Infinity : Number(f.maxPrice);

  const result = LISTINGS.filter((l) => {
    if (q) {
      // Searches both languages, so Arabic or English keywords both work
      const ar = l.ar || {};
      const haystack = [
        l.title, l.city, l.address, l.category, l.type, ar.title, ar.address, ar.city,
        UI_TEXT.ar.categories[l.category]
      ].join(" ").toLowerCase();
      if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    if (f.purpose !== "any" && l.purpose !== f.purpose) return false;
    if (f.type !== "any" && l.type !== f.type) return false;
    if (f.category.length && !f.category.includes(l.category)) return false;
    if (l.price < min || l.price > max) return false;
    if (f.beds !== "any" && l.beds < Number(f.beds)) return false;
    return true;
  });

  const sorters = {
    newest: (a, b) => b.listed.localeCompare(a.listed),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "area-desc": (a, b) => b.area - a.area
  };
  return result.sort(sorters[f.sort] || sorters.newest);
}

function initListings() {
  const form = $("#filters");
  const grid = $("#results-grid");
  if (!form || !grid) return;

  const searchInput = $("#search-q");
  const sortSelect = $("#sort");
  const countEl = $("#results-count");
  const empty = $("#empty-state");

  // Put URL state into the controls
  function setControls(f) {
    searchInput.value = f.q;
    sortSelect.value = f.sort;
    form.purpose.value = f.purpose;
    form.type.value = f.type;
    $$('input[name="category"]', form).forEach((cb) => { cb.checked = f.category.includes(cb.value); });
    form.minPrice.value = f.minPrice;
    form.maxPrice.value = f.maxPrice;
    form.beds.value = f.beds;
  }

  function getControls() {
    return {
      q: searchInput.value,
      purpose: form.purpose.value,
      type: form.type.value,
      category: $$('input[name="category"]:checked', form).map((cb) => cb.value),
      minPrice: form.minPrice.value,
      maxPrice: form.maxPrice.value,
      beds: form.beds.value,
      sort: sortSelect.value
    };
  }

  function update() {
    const f = getControls();
    writeFiltersToURL(f);
    const results = applyFilters(f);
    renderCards(grid, results);
    countEl.textContent = t("results", { n: results.length });
    empty.hidden = results.length > 0;
    grid.hidden = results.length === 0;
  }

  // Show only the categories that match the chosen property type
  function syncCategoryChips() {
    const type = form.type.value;
    $$(".chip", form).forEach((chip) => {
      const show = type === "any" || chip.dataset.type === type;
      chip.hidden = !show;
      if (!show) $("input", chip).checked = false;
    });
  }

  setControls(readFiltersFromURL());
  syncCategoryChips();
  update();
  onLangChange(update);

  let debounce;
  searchInput.addEventListener("input", () => { clearTimeout(debounce); debounce = setTimeout(update, 200); });
  $("#search-form").addEventListener("submit", (e) => { e.preventDefault(); update(); });
  sortSelect.addEventListener("change", update);
  form.addEventListener("input", (e) => {
    if (e.target.name === "type") syncCategoryChips();
    if (e.target.name === "minPrice" || e.target.name === "maxPrice") {
      clearTimeout(debounce); debounce = setTimeout(update, 300);
    } else {
      update();
    }
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); update(); closeDrawer(); });

  const reset = () => {
    setControls({ ...DEFAULT_FILTERS, sort: sortSelect.value });
    syncCategoryChips();
    update();
  };
  $("#clear-filters").addEventListener("click", reset);
  $("#empty-reset").addEventListener("click", () => { searchInput.value = ""; reset(); });

  // Mobile filter drawer
  const backdrop = $(".backdrop");
  const toggleBtn = $(".filters-toggle");
  function openDrawer() {
    form.classList.add("open");
    backdrop.classList.add("show");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    form.classList.remove("open");
    backdrop.classList.remove("show");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  toggleBtn.addEventListener("click", openDrawer);
  $(".filters-close").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 1024) closeDrawer(); });
}

/* ---------- Contact page ---------- */
function initContact() {
  const form = $("#contact-form");
  if (!form) return;
  const success = $("#form-success");

  const rules = {
    name: (v) => (v.trim() ? "" : t("errName")),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : t("errEmail")),
    message: (v) => (v.trim().length >= 10 ? "" : t("errMessage"))
  };

  // Re-show any visible errors in the new language
  onLangChange(() => {
    $$(".field.invalid input, .field.invalid textarea", form).forEach((input) => validateField(input));
  });

  function validateField(input) {
    const rule = rules[input.name];
    if (!rule) return true;
    const msg = rule(input.value);
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!msg);
    $(".error", field).textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  $$("input, textarea", form).forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("invalid")) validateField(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = Object.keys(rules).map((n) => form.elements[n]);
    const valid = inputs.map(validateField).every(Boolean);
    if (!valid) {
      inputs.find((i) => i.getAttribute("aria-invalid") === "true").focus();
      return;
    }
    // Placeholder: no backend yet. Hook this up to your form service or API.
    form.reset();
    success.classList.add("show");
    success.focus();
  });
}

/* ---------- Footer year ---------- */
function initYear() {
  const set = () => $$(".year").forEach((el) => { el.textContent = new Date().getFullYear(); });
  set();
  onLangChange(set); // the footer line is re-rendered on language change
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  initYear();
  initHome();
  initListings();
  initContact();
});
