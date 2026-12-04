/* ==========================================================================
   Language switching (English / Arabic)
   - English text lives in the HTML. Arabic text lives in js/translations.js.
   - Elements are tagged with:
       data-i18n="key"        -> innerHTML
       data-i18n-ph="key"     -> placeholder attribute
       data-i18n-aria="key"   -> aria-label attribute
       data-i18n-alt="key"    -> alt attribute (images)
   - Switching sets <html lang dir>, saves the choice, and fires a
     "langchange" event so scripts can re-render generated content.
   ========================================================================== */
const I18N = (() => {
  const root = document.documentElement;
  const originals = new WeakMap();
  let lang = root.lang === "ar" ? "ar" : "en";

  function original(el) {
    if (!originals.has(el)) {
      originals.set(el, {
        html: el.innerHTML,
        ph: el.getAttribute("placeholder"),
        aria: el.getAttribute("aria-label"),
        alt: el.getAttribute("alt")
      });
    }
    return originals.get(el);
  }

  function pick(key, fallback) {
    if (lang === "en") return fallback;
    const v = PAGE_TEXT_AR[key];
    return v == null ? fallback : v;
  }

  function applyPage() {
    document.querySelectorAll("[data-i18n], [data-i18n-ph], [data-i18n-aria], [data-i18n-alt]").forEach((el) => {
      const o = original(el);
      const d = el.dataset;
      if (d.i18n) el.innerHTML = pick(d.i18n, o.html);
      if (d.i18nPh) el.setAttribute("placeholder", pick(d.i18nPh, o.ph));
      if (d.i18nAria) el.setAttribute("aria-label", pick(d.i18nAria, o.aria));
      if (d.i18nAlt) el.setAttribute("alt", pick(d.i18nAlt, o.alt));
    });
    updateButton();
  }

  function updateButton() {
    const btn = document.querySelector(".lang-toggle");
    if (!btn) return;
    // The button names the language you'd switch TO, written in that language.
    const target = lang === "ar" ? "en" : "ar";
    btn.textContent = target === "ar" ? "ع" : "EN";
    btn.setAttribute("lang", target);
    btn.setAttribute("aria-label", target === "ar" ? "التبديل إلى العربية" : "Switch to English");
    btn.setAttribute("title", target === "ar" ? "العربية" : "English");
  }

  function setLang(next) {
    lang = next === "ar" ? "ar" : "en";
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
    applyPage();
    document.dispatchEvent(new Event("langchange"));
  }

  /* Text built by scripts. Supports {placeholders} and plural objects
     (keys follow Intl.PluralRules: zero, one, two, few, many, other). */
  function t(key, vars = {}) {
    let s = UI_TEXT[lang][key];
    if (s == null) s = UI_TEXT.en[key];
    if (s && typeof s === "object" && "n" in vars) {
      const form = new Intl.PluralRules(lang).select(vars.n);
      s = s[form] != null ? s[form] : s.other;
    }
    return String(s).replace(/\{(\w+)\}/g, (_, name) => (vars[name] != null ? vars[name] : ""));
  }

  function category(key) {
    return UI_TEXT[lang].categories[key] || UI_TEXT.en.categories[key] || key;
  }

  // Scripts load at the end of <body>, so the page is already parsed here.
  applyPage();
  const btn = document.querySelector(".lang-toggle");
  if (btn) btn.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

  return { t, category, setLang, get lang() { return lang; } };
})();
