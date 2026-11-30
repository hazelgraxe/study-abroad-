// Translates the page from English to Mongolian by looking each piece of text up in the word lists (mn-*.js).
// Anything that is not in the lists stays in English, so a missing word never breaks the page.
(function () {
  if (window.LANG !== "mn" || !window.MN) { document.documentElement.classList.remove("i18n-wait"); return; }

  const MN = window.MN, PATTERNS = window.MN_PATTERNS || [];
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, NOSCRIPT: 1 };
  const ATTRS = ["placeholder", "title", "aria-label", "alt"];
  const norm = function (s) { return s.replace(/\s+/g, " ").trim(); };

  function tr(s) {
    if (!s) return null;
    if (Object.prototype.hasOwnProperty.call(MN, s)) return MN[s];
    for (let i = 0; i < PATTERNS.length; i++) {
      const m = PATTERNS[i][0].exec(s);
      if (m) { const r = PATTERNS[i][1](m, tr); if (r) return r; }
    }
    return null;
  }

  function textNode(n) {
    const v = n.nodeValue;
    if (!v || !v.trim()) return;
    const k = norm(v), t = tr(k);
    if (t !== null && t !== k) n.nodeValue = v.match(/^\s*/)[0] + t + v.match(/\s*$/)[0];
  }

  function attrs(el) {
    ATTRS.forEach(function (a) {
      const v = el.getAttribute && el.getAttribute(a);
      if (v) { const t = tr(norm(v)); if (t !== null) el.setAttribute(a, t); }
    });
  }

  function walk(n) {
    if (n.nodeType === 3) { textNode(n); return; }
    if (n.nodeType !== 1 || SKIP[n.tagName]) return;
    attrs(n);
    if (n.children.length) {
      // a sentence with a link or bold word inside: try the whole thing first
      const hasText = Array.prototype.some.call(n.childNodes, function (c) { return c.nodeType === 3 && c.nodeValue.trim(); });
      if (hasText) { const t = tr(norm(n.innerHTML)); if (t !== null) { n.innerHTML = t; return; } }
    }
    Array.prototype.slice.call(n.childNodes).forEach(walk);
  }

  const WATCH = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS };

  function run(root) {
    obs.disconnect();
    walk(root);
    obs.observe(document.body, WATCH);
  }

  // translate anything the page draws later (scholarship cards, quiz questions, checklist steps)
  let queued = false;
  const pending = [];
  const obs = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      if (m.type === "characterData" || m.type === "attributes") pending.push(m.target);
      else m.addedNodes.forEach(function (a) { pending.push(a); });
    });
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      obs.disconnect();
      pending.splice(0).forEach(function (n) { if (n.isConnected) walk(n); });
      obs.observe(document.body, WATCH);
    });
  });

  const t0 = tr(norm(document.title));
  if (t0) document.title = t0;
  run(document.body);
  document.documentElement.classList.remove("i18n-wait");
})();