(function () {
  const STORAGE_KEY = "snappage_site_lang";

  function applyLanguage(lang) {
    const isAr = lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";

    document.querySelectorAll("[data-en]").forEach(function (el) {
      const value = el.getAttribute(isAr ? "data-ar" : "data-en");
      if (value !== null) {
        if (el.hasAttribute("data-html")) {
          el.innerHTML = value;
        } else {
          el.textContent = value;
        }
      }
    });

    const toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = isAr ? "English" : "العربية";
      toggle.setAttribute("aria-label", isAr ? "Switch to English" : "التبديل إلى العربية");
    }

    const titleEl = document.querySelector("title[data-en]");
    if (titleEl) {
      const nextTitle = titleEl.getAttribute(isAr ? "data-ar" : "data-en");
      if (nextTitle) document.title = nextTitle;
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    let saved = "en";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "ar" || stored === "en") saved = stored;
    } catch (_) {}

    applyLanguage(saved);

    const toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const next = document.documentElement.lang === "ar" ? "en" : "ar";
        applyLanguage(next);
      });
    }
  });
})();
