(function () {
  const esc = function (t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; };
  const link = function (name) { return "join.html?service=" + encodeURIComponent(name); };

  document.getElementById("services").innerHTML = SERVICES.map(function (s) {
    return '<div class="card pcard' + (s.featured ? " featured" : "") + '">' +
      (s.featured ? '<span class="badge">Most complete</span>' : "") +
      "<h3>" + esc(s.name) + "</h3>" +
      '<div class="price">' + fmtMNT(s.price) + " <small>/ " + esc(s.unit) + "</small></div>" +
      '<div class="usd">' + fmtUSD(s.price) + " USD</div>" +
      "<p>" + esc(s.desc) + "</p>" +
      "<ul>" + s.includes.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" +
      '<a class="btn' + (s.featured ? "" : " ghost") + '" href="' + link(s.name) + '">Book this</a></div>';
  }).join("");

  document.getElementById("services").insertAdjacentHTML("afterend",
    '<p class="meta" style="margin-top:16px">Dollar amounts are approximate (about ' +
    CURRENCY.mntPerUsd.toLocaleString("en-US") + " MNT per US dollar, checked " + esc(CURRENCY.updated) +
    ") and change with the exchange rate. We confirm the final amount when you book.</p>");

  document.getElementById("more").innerHTML = MORE_SERVICES.map(function (s) {
    return '<div class="card pcard"><h3>' + esc(s.name) + "</h3>" +
      '<div class="price" style="font-size:1.3rem">' + (s.price ? fmtMNT(s.price) : "Ask for a price") + "</div>" +
      (s.price ? '<div class="usd">' + fmtUSD(s.price) + " USD</div>" : "") +
      "<p>" + esc(s.desc) + '</p><p style="margin-top:16px"><a class="btn ghost" href="' + link(s.name) + '">Ask about this</a></p></div>';
  }).join("");
})();