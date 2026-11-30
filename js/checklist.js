const STEPS = [
  { phase: "Explore", title: "Explore fields and choose a direction", text: "Take the major test and talk to people who study the fields you like.", weeks: 24, link: ["test.html", "Take the major test"] },
  { phase: "Explore", title: "Shortlist countries and universities", text: "Compare programs, language requirements, costs and deadlines.", weeks: 20 },
  { phase: "Fund", title: "Find scholarships", text: "Note each deadline and eligibility rule on the official page.", weeks: 18, link: ["scholarships.html", "Browse scholarships"] },
  { phase: "Prepare", title: "Check admission requirements", text: "Grades, language tests and documents differ between universities.", weeks: 16 },
  { phase: "Prepare", title: "Prepare language or entrance tests", text: "Book early, because test dates fill up. Aim to sit the test at least a month before the deadline so you can retake it if you need to.", weeks: 14, link: ["pricing.html", "See IELTS preparation"] },
  { phase: "Prepare", title: "Gather your documents", text: "Transcripts, passport, certificates, and translations if required.", weeks: 10 },
  { phase: "Prepare", title: "Ask for recommendation letters", text: "Give referees plenty of time and a short summary of your achievements.", weeks: 8 },
  { phase: "Apply", title: "Write your essays or statement", text: "Tell your own story, and ask a mentor or teacher to read a draft.", weeks: 6, link: ["pricing.html", "See essay revision"] },
  { phase: "Apply", title: "Submit before the deadline", text: "Submit a little early in case something goes wrong.", weeks: 1 },
  { phase: "After", title: "Plan visa, housing and finances", text: "Check the official university and embassy guidance for your situation.", weeks: -4 }
];
const PHASES = [["Explore", "Explore"], ["Fund", "Find funding"], ["Prepare", "Prepare"], ["Apply", "Apply"], ["After", "After you apply"]];

const $ = function (id) { return document.getElementById(id); };
const esc = function (t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; };

function load() { try { return JSON.parse(localStorage.getItem("mm-checklist") || "[]"); } catch (e) { return []; } }
function save(list) { try { localStorage.setItem("mm-checklist", JSON.stringify(list)); } catch (e) {} }
function loadDeadline() { try { return localStorage.getItem("mm-deadline") || ""; } catch (e) { return ""; } }
function saveDeadline(v) { try { if (v) localStorage.setItem("mm-deadline", v); else localStorage.removeItem("mm-deadline"); } catch (e) {} }

// ---------- dates ----------
function parseDate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || "");
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}
function startOfToday() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
function nice(d) { return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }

// work backwards from the deadline; squeeze the steps together if there is less than 24 weeks
function makePlan(deadline) {
  const days = Math.round((deadline - startOfToday()) / 86400000);
  if (days < 1) return null;
  const scale = Math.min(1, days / (24 * 7));
  return STEPS.map(function (s) {
    let date;
    if (s.weeks < 0) date = addDays(deadline, -s.weeks * 7);
    else date = addDays(deadline, -Math.max(1, Math.round(s.weeks * 7 * scale)));
    return { title: s.title, text: s.text, weeks: s.weeks, date: date };
  });
}

function planMessage(deadline) {
  const days = Math.round((deadline - startOfToday()) / 86400000);
  const weeks = Math.round(days / 7);
  if (days < 1) return "That date has passed. Pick a date in the future.";
  if (days < 56) return "Tight timeline: about " + weeks + " weeks to go, so the steps are squeezed together. Start today and ask for help early.";
  if (days < 168) return "About " + weeks + " weeks to go. That is shorter than the ideal 24 weeks, so the steps sit a little closer together.";
  return "About " + weeks + " weeks to go, which is enough for the full plan.";
}

// ---------- calendar file (.ics) ----------
function icsDate(d) { return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0"); }
function icsText(t) { return String(t).replace(/[\\;,]/g, function (m) { return "\\" + m; }).replace(/\n/g, "\\n"); }
function buildICS(plan, deadline) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const events = plan.map(function (p) { return { date: p.date, title: p.title, text: p.text }; });
  events.push({ date: deadline, title: "Application deadline", text: "Final day to submit. Aim to apply before this date." });
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mind Mentorship//Application planner//EN", "CALSCALE:GREGORIAN"];
  events.forEach(function (e, i) {
    lines.push("BEGIN:VEVENT", "UID:mm-" + i + "-" + icsDate(e.date) + "@mindmentorship",
      "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + icsDate(e.date), "DTEND;VALUE=DATE:" + icsDate(addDays(e.date, 1)),
      "SUMMARY:" + icsText("Mind Mentorship: " + e.title), "DESCRIPTION:" + icsText(e.text), "END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
function download(text, name) {
  const blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

// ---------- page ----------
const when = $("when"), pick = $("pick");

pick.add(new Option("Choose a scholarship…", ""));
SCHOLARSHIPS.filter(function (s) { return s.deadline && s.deadline >= new Date().toISOString().slice(0, 10); })
  .forEach(function (s) { pick.add(new Option(s.name + " (" + s.deadline + (s.status === "soon" ? ", expected" : "") + ")", s.deadline)); });

when.value = loadDeadline();

function render() {
  const done = load();
  const deadline = parseDate(when.value);
  const plan = deadline ? makePlan(deadline) : null;
  const today = startOfToday();

  $("planmsg").textContent = deadline ? planMessage(deadline) : "Choose a deadline to see a suggested date for every step. This is suggested pacing only, so always follow each university’s official deadlines.";

  $("count").textContent = done.length + " of " + STEPS.length + " steps done";
  $("bar").style.width = (done.length / STEPS.length * 100) + "%";
  const nextIdx = STEPS.findIndex(function (s, i) { return !done.includes(i); });
  $("next").textContent = nextIdx === -1 ? "Everything is ticked off. Well done." :
    "Next up: " + STEPS[nextIdx].title + (plan ? " (suggested by " + nice(plan[nextIdx].date) + ")" : "");

  $("phases").innerHTML = PHASES.map(function (ph) {
    const rows = STEPS.map(function (s, i) { return { s: s, i: i }; }).filter(function (r) { return r.s.phase === ph[0]; });
    const doneHere = rows.filter(function (r) { return done.includes(r.i); }).length;
    return '<div class="phase"><h2>' + esc(ph[1]) + "<span>" + doneHere + " of " + rows.length + "</span></h2>" +
      rows.map(function (r) {
        const on = done.includes(r.i);
        let whenHtml = "";
        if (plan) {
          const d = plan[r.i].date;
          const late = !on && r.s.weeks >= 0 && d < today;
          whenHtml = '<div class="when' + (late ? " late" : "") + '">' +
            (r.s.weeks < 0 ? "Suggested around " : "Suggested by ") + nice(d) + (late ? " (past due)" : "") + "</div>";
        }
        return '<div class="stp' + (on ? " done" : "") + '"><input class="cb" type="checkbox" id="s' + r.i + '" data-i="' + r.i + '"' + (on ? " checked" : "") + ">" +
          '<div class="body"><label class="ttl" for="s' + r.i + '">' + (r.i + 1) + ". " + esc(r.s.title) + "</label><p>" + esc(r.s.text) + "</p>" + whenHtml +
          (r.s.link ? '<a class="steplink" href="' + r.s.link[0] + '">' + esc(r.s.link[1]) + "</a>" : "") + "</div></div>";
      }).join("") + "</div>";
  }).join("");

  document.querySelectorAll(".stp input.cb").forEach(function (box) {
    box.onchange = function () {
      const i = Number(box.dataset.i);
      let list = load();
      list = box.checked ? list.concat(i) : list.filter(function (n) { return n !== i; });
      save(list);
      render();
    };
  });
}

when.onchange = function () { saveDeadline(when.value); pick.value = ""; render(); };
pick.onchange = function () { if (pick.value) { when.value = pick.value; saveDeadline(pick.value); render(); } };
$("clear").onclick = function () { when.value = ""; pick.value = ""; saveDeadline(""); render(); };
$("ics").onclick = function () {
  const deadline = parseDate(when.value);
  const plan = deadline ? makePlan(deadline) : null;
  if (!plan) { $("planmsg").textContent = "Choose a future deadline first, then download your calendar."; return; }
  download(buildICS(plan, deadline), "mind-mentorship-plan.ics");
};
$("reset").onclick = function () { if (confirm("Clear all your ticked steps?")) { save([]); render(); } };

render();
