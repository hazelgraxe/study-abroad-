const groups = {
  computing: "Computing & Data",
  engineering: "Engineering",
  business: "Business & Economics",
  health: "Health & Life Sciences",
  science: "Natural Sciences & Math",
  arts: "Arts & Design",
  social: "Social Sciences & Education"
};

const questions = [
  {
    text: "Which free-weekend project sounds best?",
    options: [
      { text: "Build an app or website", points: { computing: 2, engineering: 1 } },
      { text: "Design a poster, video or story", points: { arts: 2, social: 1 } },
      { text: "Plan a small business or event", points: { business: 2, social: 1 } },
      { text: "Volunteer at a clinic or care project", points: { health: 2, social: 1 } }
    ]
  },
  {
    text: "Which school subject did you enjoy most?",
    options: [
      { text: "Math or physics", points: { science: 2, engineering: 1, computing: 1 } },
      { text: "Biology or chemistry", points: { health: 2, science: 1 } },
      { text: "History, languages or literature", points: { social: 2, arts: 1 } },
      { text: "Economics or anything about money and markets", points: { business: 2 } }
    ]
  },
  {
    text: "How do you like to solve problems?",
    options: [
      { text: "Break them into logical steps", points: { computing: 2, engineering: 1 } },
      { text: "Run experiments and test ideas", points: { science: 2, health: 1 } },
      { text: "Talk with people and understand their needs", points: { social: 2, business: 1 } },
      { text: "Imagine creative new approaches", points: { arts: 2, business: 1 } }
    ]
  },
  {
    text: "Which headline would you most want to read?",
    options: [
      { text: "New AI system learns to predict disease", points: { computing: 2, health: 1 } },
      { text: "New bridge design survives record earthquake", points: { engineering: 2 } },
      { text: "Startup grows from a dorm room to 50 countries", points: { business: 2 } },
      { text: "Scientists discover a new species", points: { science: 2 } }
    ]
  },
  {
    text: "What kind of workplace appeals to you?",
    options: [
      { text: "A lab or research team", points: { science: 2, health: 1 } },
      { text: "A workshop or build site", points: { engineering: 2 } },
      { text: "A studio or creative team", points: { arts: 2 } },
      { text: "Classrooms, communities or public offices", points: { social: 2 } }
    ]
  },
  {
    text: "Which strength do your friends mention about you?",
    options: [
      { text: "You are analytical and precise", points: { computing: 1, science: 1, engineering: 1 } },
      { text: "You are persuasive and organized", points: { business: 2, social: 1 } },
      { text: "You are empathetic and a good listener", points: { health: 1, social: 2 } },
      { text: "You are imaginative and original", points: { arts: 2 } }
    ]
  },
  {
    text: "What matters most in your future career?",
    options: [
      { text: "Solving hard technical problems", points: { computing: 1, engineering: 1, science: 1 } },
      { text: "Earning well and building something of my own", points: { business: 2 } },
      { text: "Helping people directly", points: { health: 2, social: 1 } },
      { text: "Making things people enjoy", points: { arts: 2 } }
    ]
  },
  {
    text: "Which question fascinates you most?",
    options: [
      { text: "How does the human body work?", points: { health: 2, science: 1 } },
      { text: "How do societies and economies change?", points: { social: 1, business: 2 } },
      { text: "How can machines learn?", points: { computing: 2 } },
      { text: "What makes a design beautiful or useful?", points: { arts: 1, engineering: 1 } }
    ]
  }
];

let current = 0;
const scores = {};
const box = document.getElementById("quiz");

function showQuestion() {
  if (current >= questions.length) {
    showResult();
    return;
  }

  const q = questions[current];
  box.innerHTML = `
    <p class="note">Question ${current + 1} of ${questions.length}</p>
    <h2>${q.text}</h2>
  `;

  for (const opt of q.options) {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = opt.text;

    button.addEventListener("click", function () {
      for (const field in opt.points) {
        scores[field] = (scores[field] || 0) + opt.points[field];
      }
      current++;
      showQuestion();
    });

    box.appendChild(button);
  }
}

function showResult() {
  const ranked = Object.keys(groups).sort(function (a, b) {
    return (scores[b] || 0) - (scores[a] || 0);
  });
  const top3 = ranked.slice(0, 3);

  box.innerHTML = `
    <h2>Your starting directions</h2>
    <p class="note">This is a starting point, not a final answer. Use it to research these fields and talk with a mentor.</p>
  `;

  top3.forEach(function (field, index) {
    box.innerHTML += `<div class="card"><strong>${index + 1}. ${groups[field]}</strong></div>`;
  });

  box.innerHTML += `<button class="option" id="restart">Retake the test</button>`;
  document.getElementById("restart").addEventListener("click", function () {
    current = 0;
    for (const key in scores) {
      delete scores[key];
    }
    showQuestion();
  });
}

showQuestion();
