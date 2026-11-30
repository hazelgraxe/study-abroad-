const $ = function (id) { return document.getElementById(id); };
const esc = function (t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; };

const quiz = $("quiz");
let qi = 0;
let choices = [];   // choices[i] = index of the answer picked for question i

function start() { qi = 0; choices = []; showQuestion(); }

// add up the points, and remember which answers pushed each major
function totals() {
  const scores = {}, reasons = {};
  choices.forEach(function (c, i) {
    const opt = QUESTIONS[i][1][c];
    for (const m in opt[1]) {
      scores[m] = (scores[m] || 0) + opt[1][m];
      (reasons[m] = reasons[m] || []).push({ answer: opt[0], points: opt[1][m] });
    }
  });
  return { scores: scores, reasons: reasons };
}

function showQuestion() {
  if (qi >= QUESTIONS.length) { showResult(); return; }
  const q = QUESTIONS[qi];
  quiz.innerHTML =
    '<div class="meta">Question ' + (qi + 1) + " of " + QUESTIONS.length + "</div>" +
    '<div class="progress"><i style="width:' + (qi / QUESTIONS.length * 100) + '%"></i></div>' +
    "<h3>" + esc(q[0]) + "</h3>";

  q[1].forEach(function (option, idx) {
    const b = document.createElement("button");
    b.className = "opt";
    b.textContent = option[0];
    b.onclick = function () { choices[qi] = idx; qi++; showQuestion(); };
    quiz.appendChild(b);
  });

  if (qi > 0) {
    const back = document.createElement("button");
    back.className = "btn ghost";
    back.type = "button";
    back.style.marginTop = "14px";
    back.textContent = "Back";
    back.onclick = function () { qi--; choices.pop(); showQuestion(); };
    quiz.appendChild(back);
  }
}

function showResult() {
  const t = totals();
  const ranked = Object.keys(GROUPS)
    .sort(function (a, b) { return (t.scores[b] || 0) - (t.scores[a] || 0); })
    .slice(0, 3);
  const max = t.scores[ranked[0]] || 1;
  const close = ranked[1] && (t.scores[ranked[1]] || 0) >= 0.9 * max;

  quiz.innerHTML =
    "<h3>Your top three majors to explore</h3>" +
    '<p class="meta">A starting point, not a final answer. Research these majors, look at the courses, and talk with students and mentors before you decide.</p>' +
    (close ? '<p class="meta"><b>Your top two are very close,</b> so read both carefully.</p>' : "") +
    ranked.map(function (k, i) {
      const info = MAJOR_INFO[k] || {};
      const pct = Math.round((t.scores[k] || 0) / max * 100);
      const why = (t.reasons[k] || []).slice().sort(function (a, b) { return b.points - a.points; }).slice(0, 3);
      return '<div class="card res"><div class="top"><strong>' + (i + 1) + ". " + esc(GROUPS[k]) + "</strong>" +
        '<a class="btn ghost" href="scholarships.html?field=' + k + '">See scholarships</a></div>' +
        '<div class="fill"><i style="width:' + pct + '%"></i></div>' +
        '<p style="margin:12px 0 0">' + esc(info.desc || "") + "</p>" +
        (why.length ? '<div class="why"><b>Why it came up</b><ul>' + why.map(function (w) { return "<li>You chose “" + esc(w.answer) + "”</li>"; }).join("") + "</ul></div>" : "") +
        (info.subjects ? '<p style="margin:12px 0 0"><b>Typical first subjects:</b> ' + esc(info.subjects) + "</p>" : "") +
        (info.paths ? '<p style="margin:12px 0 0"><b>Paths to look at:</b></p><div class="paths">' + info.paths.map(function (p) { return '<span class="tag">' + esc(p) + "</span>"; }).join("") + "</div>" : "") +
        "</div>";
    }).join("") +
    '<div class="btns"><button class="btn ghost" id="again" type="button">Retake the test</button>' +
    '<a class="btn" href="mentor.html">Talk to a mentor</a>' +
    '<a class="btn ghost" href="checklist.html">Plan your application</a></div>';

  $("again").onclick = start;
}

start();
