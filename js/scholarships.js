const $ = function (id) { return document.getElementById(id); };
const esc = function (t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; };

const fLevel = $("fLevel"), fCountry = $("fCountry"), fField = $("fField"), fStatus = $("fStatus"), q = $("q"), onlySaved = $("onlySaved");

const STATUS = {
  open:   { label: "Open now",        order: 0 },
  soon:   { label: "Opening soon",    order: 1 },
  varies: { label: "Deadline varies", order: 2 },
  closed: { label: "Closed for now",  order: 3 }
};

const CODES = { "China": "CHN", "Hungary": "HUN", "United States": "USA", "Australia": "AUS", "United Kingdom": "GBR", "Any": "ANY" };
function codeOf(c) { return CODES[c] || c.slice(0, 3).toUpperCase(); }

// saved scholarships live in the visitor's own browser
function getSaved() { try { return JSON.parse(localStorage.getItem("mm-saved") || "[]"); } catch (e) { return []; } }
function setSaved(list) { try { localStorage.setItem("mm-saved", JSON.stringify(list)); } catch (e) {} }

Object.keys(GROUPS).forEach(function (k) { fField.add(new Option(GROUPS[k], k)); });
const countries = [...new Set(SCHOLARSHIPS.map(function (s) { return s.country; }).filter(function (c) { return c !== "Any"; }))].sort();
countries.forEach(function (c) { fCountry.add(new Option(c, c)); });

// destination chips
$("dest").innerHTML = [["", "All countries", ""]].concat(countries.map(function (c) { return [c, c, codeOf(c)]; }))
  .map(function (i) {
    return '<button type="button" class="chip2" data-c="' + esc(i[0]) + '" aria-pressed="false">' +
      (i[2] ? "<b>" + i[2] + "</b>" : "") + esc(i[1]) + "</button>";
  }).join("");
$("dest").querySelectorAll(".chip2").forEach(function (b) {
  b.onclick = function () { fCountry.value = b.dataset.c; render(); };
});

function daysLeft(deadline) { return Math.ceil((new Date(deadline) - new Date()) / 86400000); }
function niceDate(d) { return new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
function section(title, html) { return html ? "<h4>" + title + "</h4>" + html : ""; }
function list(items) { return items && items.length ? "<ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" : ""; }
function para(text) { return text ? "<p>" + esc(text) + "</p>" : ""; }

let first = true;

function render() {
  const today = new Date().toISOString().slice(0, 10);
  const saved = getSaved();
  const text = q.value.trim().toLowerCase();

  const out = SCHOLARSHIPS.filter(function (s) {
    return (!s.deadline || s.deadline >= today) &&
      (!text || (s.name + " " + s.org + " " + s.country).toLowerCase().includes(text)) &&
      (!fLevel.value || s.level === fLevel.value || s.level === "Any") &&
      (!fCountry.value || s.country === fCountry.value || s.country === "Any") &&
      (!fField.value || s.fields.includes(fField.value) || s.fields.includes("any")) &&
      (!fStatus.value || s.status === fStatus.value) &&
      (!onlySaved.checked || saved.includes(s.name));
  }).sort(function (a, b) {
    const sa = STATUS[a.status] ? STATUS[a.status].order : 9;
    const sb = STATUS[b.status] ? STATUS[b.status].order : 9;
    if (sa !== sb) return sa - sb;
    if (a.deadline && b.deadline) return a.deadline.localeCompare(b.deadline);
    return 0;
  });

  $("count").textContent = out.length + (out.length === 1 ? " scholarship" : " scholarships");

  // the entrance animation plays once, on the first draw only
  $("list").classList.toggle("enter", first);
  first = false;

  $("list").innerHTML = out.length ? out.map(function (s, i) {
    const st = STATUS[s.status] || { label: "Check details" };
    const d = s.deadline ? daysLeft(s.deadline) : null;
    const isSaved = saved.includes(s.name);
    const deadlineCell = s.deadline
      ? esc(niceDate(s.deadline)) + ' <span class="' + (d <= 30 ? "late" : "mute") + '">(' + d + (d === 1 ? " day left" : " days left") + ")</span>"
      : '<span class="mute">No fixed date</span>';

    return '<article class="tk tk-' + esc(s.status || "varies") + '" style="--i:' + i + '">' +
      '<div class="tk-stub"><div class="tk-code">' + esc(codeOf(s.country)) + "</div>" +
      '<div><div class="tk-state">' + esc(st.label) + '</div><div class="tk-where">' + esc(s.country === "Any" ? "Many countries" : s.country) + "</div></div></div>" +
      '<div class="tk-main"><h3 class="tk-title">' + esc(s.name) + '</h3><p class="tk-org">' + esc(s.org.replace(/ · /g, ", ")) + "</p>" +
      '<p class="tk-line">' + esc(s.statusText || "") + "</p>" +
      '<dl class="tk-facts">' +
      "<div><dt>Level</dt><dd>" + esc(s.level === "Any" ? "Bachelor, Master, PhD" : s.level) + "</dd></div>" +
      "<div><dt>Funding</dt><dd>" + esc(s.funding) + "</dd></div>" +
      "<div><dt>Deadline</dt><dd>" + deadlineCell + "</dd></div></dl>" +
      '<details class="tk-more"><summary>Full details</summary>' +
      section("Who can apply", para(s.who)) +
      section("How to apply", list(s.how)) +
      section("What it covers", para(s.covers)) +
      section("Last round", para(s.lastCall)) +
      section("Good to know", list(s.notes)) +
      "</details>" +
      '<div class="tk-foot"><span class="meta">Checked ' + esc(s.verified ? niceDate(s.verified) : "") + '</span><div class="tk-actions">' +
      '<button type="button" class="star' + (isSaved ? " on" : "") + '" data-name="' + esc(s.name) + '" aria-label="' + (isSaved ? "Remove from saved" : "Save scholarship") + '" title="Save">' + (isSaved ? "★" : "☆") + "</button>" +
      '<a class="btn" href="' + esc(s.link) + '" target="_blank" rel="noopener">Official page</a></div></div>' +
      "</div></article>";
  }).join("") : '<p class="meta">' + (onlySaved.checked ? "You haven’t saved any scholarships yet. Tap ☆ on a ticket to save it." : "Nothing matches these filters yet. Clear a filter to see more.") + "</p>";

  document.querySelectorAll(".chip2").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.dataset.c === fCountry.value));
  });

  document.querySelectorAll(".star").forEach(function (b) {
    b.onclick = function () {
      let s2 = getSaved();
      const name = b.dataset.name;
      const now = !s2.includes(name);
      s2 = now ? s2.concat(name) : s2.filter(function (n) { return n !== name; });
      setSaved(s2);
      if (onlySaved.checked) { render(); return; }   // keep open details open otherwise
      b.classList.toggle("on", now);
      b.textContent = now ? "★" : "☆";
      b.setAttribute("aria-label", now ? "Remove from saved" : "Save scholarship");
    };
  });
}

[fLevel, fCountry, fField, fStatus, onlySaved].forEach(function (el) { el.onchange = render; });
q.oninput = render;

const fromUrl = new URLSearchParams(window.location.search).get("field");
if (fromUrl && GROUPS[fromUrl]) fField.value = fromUrl;

render();