(function () {
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "";

  /* ---------- language (English / Mongolian) ---------- */
  function pickLang() {
    const p = new URLSearchParams(location.search).get("lang");
    if (p === "mn" || p === "en") { try { localStorage.setItem("mm-lang", p); } catch (e) {} return p; }
    try { const s = localStorage.getItem("mm-lang"); if (s === "mn" || s === "en") return s; } catch (e) {}
    return /^mn/i.test(navigator.language || "") ? "mn" : "en";
  }
  const LANG = pickLang();
  window.LANG = LANG;
  document.documentElement.lang = LANG;

  /* ---------- theme (light / dark) ---------- */
  function savedTheme() { try { return localStorage.getItem("mm-theme"); } catch (e) { return null; } }
  function systemTheme() { return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    const b = document.getElementById("theme");
    if (b) {
      b.textContent = t === "dark" ? "☀" : "☾";
      b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
      b.title = t === "dark" ? "Light mode" : "Dark mode";
    }
  }
  applyTheme(savedTheme() || systemTheme());

  /* ---------- menu ---------- */
  const links = [
    ["home", "Home", root + "index.html"],
    ["scholarships", "Scholarships", root + "pages/scholarships.html"],
    ["test", "Major test", root + "pages/test.html"],
    ["checklist", "Checklist", root + "pages/checklist.html"],
    ["mentor", "Mentor", root + "pages/mentor.html"],
    ["pricing", "Pricing", root + "pages/pricing.html"],
    ["about", "About", root + "pages/about.html"]
  ];

  const nav = links.map(function (l) {
    return '<a href="' + l[2] + '"' + (l[0] === page ? ' class="active"' : "") + ">" + l[1] + "</a>";
  }).join("");

  document.body.insertAdjacentHTML("afterbegin",
    '<header><div class="wrap bar">' +
    '<a class="logo" href="' + root + 'index.html"><img src="' + root + 'images/logo-mark.png" alt="">' + SITE.name + "</a>" +
    '<nav id="nav">' + nav + '<a class="btn" href="' + root + 'pages/join.html">Get guidance</a></nav>' +
    '<div class="tools">' +
    '<button class="langbtn" id="lang" type="button"></button>' +
    '<button class="themebtn" id="theme" type="button"></button>' +
    '<button class="burger" id="burger" type="button" aria-label="Open menu">Menu</button>' +
    "</div></div></header>");

  document.body.insertAdjacentHTML("beforeend",
    '<footer><div class="wrap">' +
    "<span>© " + new Date().getFullYear() + " " + SITE.name + " · Built by Undral Batsaikhan</span>" +
    '<div class="links">' +
    '<a href="' + root + 'pages/faq.html">FAQ</a>' +
    '<a href="' + root + 'pages/join.html">Join</a>' +
    '<a href="' + root + 'pages/privacy.html">Privacy</a>' +
    '<a href="' + SITE.instagram + '" target="_blank" rel="noopener">Instagram</a></div>' +
    "</div></footer>");

  // skip link for keyboard users
  const main = document.querySelector("main");
  if (main) main.id = "main";
  document.body.insertAdjacentHTML("afterbegin", '<a class="skip" href="#main">Skip to content</a>');

  applyTheme(document.documentElement.getAttribute("data-theme"));

  document.getElementById("theme").onclick = function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem("mm-theme", next); } catch (e) {}
    applyTheme(next);
  };

  // language button: shows the language you can switch TO
  const langBtn = document.getElementById("lang");
  langBtn.textContent = LANG === "mn" ? "EN" : "МН";
  langBtn.setAttribute("aria-label", LANG === "mn" ? "Switch to English" : "Switch to Mongolian");
  langBtn.onclick = function () {
    const next = LANG === "mn" ? "en" : "mn";
    try { localStorage.setItem("mm-lang", next); } catch (e) {}
    const u = new URL(location.href);
    u.searchParams.delete("lang");
    location.href = u.toString();
  };

  document.getElementById("burger").onclick = function () {
    document.getElementById("nav").classList.toggle("open");
  };

  // favicon
  const icon = document.createElement("link");
  icon.rel = "icon";
  icon.href = root + "images/logo-mark.png";
  document.head.appendChild(icon);

  // fade-in on scroll
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".card, .stat, details").forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ---------- Mongolian: load the word lists, then the translator ---------- */
  if (LANG === "mn") {
    const root2 = document.documentElement;
    root2.classList.add("i18n-wait");                       // hide the page for a moment so English never flashes
    setTimeout(function () { root2.classList.remove("i18n-wait"); }, 2000);   // safety net
    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Noto+Serif:wght@600;700&display=swap";
    document.head.appendChild(font);
    const files = ["mn-ui.js", "mn-data.js", "mn-pages.js", "i18n.js"];
    (function next(i) {
      if (i >= files.length) return;
      const s = document.createElement("script");
      s.src = root + "js/" + files[i];
      s.onload = s.onerror = function () { next(i + 1); };   // a missing file is fine, we just move on
      document.head.appendChild(s);
    })(0);
  }
})();