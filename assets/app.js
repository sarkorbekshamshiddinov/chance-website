/* chance. website v3 — Polish first, no waitlist form while backend is closed. */
(function () {
  "use strict";
  var LANGS = ["pl", "en", "uz", "ru", "uk"];
  var TITLES = {
    pl: "chance. — randki i poznawanie ludzi w Warszawie",
    en: "chance. — Dating & Social Discovery in Warsaw",
    uz: "chance. — Varshavada tanishuv va odamlar",
    ru: "chance. — знакомства и люди в Варшаве",
    uk: "chance. — знайомства і люди у Варшаві"
  };
  var dict = window.CHANCE_I18N || {};
  var lang = "pl"; /* Polish first: Warsaw is the first market */
  try {
    var saved = localStorage.getItem("chance-website-lang");
    if (saved && LANGS.indexOf(saved) > -1) lang = saved;
  } catch (e) { /* storage unavailable: stay Polish */ }

  function t(key) {
    return (dict[lang] && dict[lang][key]) || (dict.pl && dict.pl[key]) || key;
  }
  function applyLang(next) {
    lang = LANGS.indexOf(next) > -1 ? next : "pl";
    document.documentElement.lang = lang;
    document.title = TITLES[lang] || TITLES.pl;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    var sel = document.getElementById("langSelect");
    if (sel) { sel.value = lang; sel.setAttribute("aria-label", t("lang_label")); }
    try { localStorage.setItem("chance-website-lang", lang); } catch (e) {}
  }
  var sel = document.getElementById("langSelect");
  if (sel) sel.addEventListener("change", function () { applyLang(sel.value); });
  applyLang(lang);

  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  function closeMenu(refocus) {
    if (!navLinks.classList.contains("open")) return;
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    if (refocus) menuBtn.focus();
  }
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu(true);
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu(false);
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
