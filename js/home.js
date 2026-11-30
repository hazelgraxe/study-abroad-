(function () {
  const esc = function (t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; };
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // closing soon
  const box = document.getElementById("soon");
  if (box) {
    const today = new Date().toISOString().slice(0, 10);
    const next = SCHOLARSHIPS
      .filter(function (s) { return s.deadline && s.deadline >= today; })
      .sort(function (a, b) { return a.deadline.localeCompare(b.deadline); })
      .slice(0, 3);

    box.innerHTML = next.length ? next.map(function (s) {
      const d = Math.ceil((new Date(s.deadline) - new Date()) / 86400000);
      return '<div class="card sch"><div><h3>' + esc(s.name) + "</h3>" +
        '<div class="meta">' + esc(s.org) + " · " + esc(s.country) + " · " + esc(s.level) + "</div>" +
        '<div><span class="tag' + (d <= 30 ? " soon" : "") + '">' + d + (d === 1 ? " day left" : " days left") + "</span>" +
        (s.sample ? '<span class="tag sample">Sample</span>' : "") + "</div></div>" +
        '<a class="btn ghost" href="' + esc(s.link) + '" target="_blank" rel="noopener">Learn more</a></div>';
    }).join("") : '<p class="meta">New scholarships are being added. Check back soon.</p>';
  }

  // services preview (reads from SERVICES in data.js)
  const sv = document.getElementById("svc");
  if (sv) {
    const picks = [SERVICES[0], SERVICES[1], SERVICES.find(function (s) { return s.featured; })]
      .filter(function (s, i, a) { return s && a.indexOf(s) === i; });
    sv.innerHTML = picks.map(function (s) {
      return '<div class="card pcard' + (s.featured ? " featured" : "") + '">' +
        (s.featured ? '<span class="badge">Most complete</span>' : "") +
        "<h3>" + esc(s.name) + "</h3>" +
        '<div class="price">' + fmtMNT(s.price) + " <small>/ " + esc(s.unit) + "</small></div>" +
        '<div class="usd">' + fmtUSD(s.price) + " USD</div>" +
        "<p>" + esc(s.desc) + '</p><p style="margin-top:18px"><a class="btn' + (s.featured ? "" : " ghost") +
        '" href="pages/join.html?service=' + encodeURIComponent(s.name) + '">Book this</a></p></div>';
    }).join("");
  }

  // scrolling ribbon
  const tr = document.getElementById("track");
  if (tr) {
    const words = ["Scholarships", "Major test", "Essay revision", "Interview prep", "IELTS preparation", "Common App", "Application checklist", "One-on-one counseling"];
    const html = words.map(function (w) { return "<span>" + w + "</span>"; }).join("");
    tr.innerHTML = html + html;
  }

  // count-up numbers
  document.querySelectorAll(".num2").forEach(function (el) {
    const to = Number(el.dataset.to);
    const suffix = el.dataset.suffix || "";
    if (reduce || !("IntersectionObserver" in window)) { el.textContent = to + suffix; return; }
    el.textContent = "0" + suffix;
    new IntersectionObserver(function (entries, obs) {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now();
      (function tick(t) {
        const p = Math.min((t - t0) / 1200, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.4 }).observe(el);
  });
})();