// ===== SITE SETTINGS =====
const SITE = {
  name: "Mind Mentorship",
  instagram: "https://www.instagram.com/mind.mentorship__",
  // Paste your Google Form embed link here (Google Forms > Send > the <> tab > copy the src="..." link).
  formUrl: "\"https://docs.google.com/forms/d/e/1FAIpQLSdd-MvlTOVFM4Te3NfjYuyM5itKsaznUOInDZuXIIjML5p-0g/viewform?embedded=true"
};

// ===== MAJORS (shared by the test and the scholarship filters) =====
// Add or remove majors here. Every key must also appear in the question points below.
const GROUPS = {
  cs: "Computer Science",
  data: "Data Science & AI",
  engineering: "Engineering",
  architecture: "Architecture",
  business: "Business & Finance",
  health: "Medicine & Health Sciences",
  energy: "Environmental & Energy Science",
  psychology: "Psychology"
};

// What each result shows: a short description, typical first subjects and study paths to look at.
const MAJOR_INFO = {
  cs: {
    desc: "Designing, building and testing software and computer systems: apps, websites, games, operating systems and more.",
    subjects: "programming, data structures and algorithms, discrete math, computer systems, databases",
    paths: ["Software engineering", "Cybersecurity", "Artificial intelligence", "Games and graphics", "Systems and networks"]
  },
  data: {
    desc: "Using statistics, programming and machine learning to find patterns in data and turn them into decisions or predictions.",
    subjects: "statistics, probability, linear algebra, programming (Python or R), machine learning, databases",
    paths: ["Machine learning", "Data engineering", "Business analytics", "Bioinformatics", "Statistics"]
  },
  engineering: {
    desc: "Applying math and physics to design and build things that work, from machines and electronics to bridges and power systems.",
    subjects: "calculus, physics, mechanics, electric circuits, materials, engineering design",
    paths: ["Mechanical", "Electrical and electronic", "Civil and structural", "Chemical", "Mechatronics and robotics"]
  },
  architecture: {
    desc: "Designing buildings and spaces by combining creativity, structure, technology and how people live and move. Many programs include studio work and ask for a portfolio.",
    subjects: "design studio, architectural history, structures and materials, drawing and 3D modeling, urban planning",
    paths: ["Architectural design", "Urban design and planning", "Interior architecture", "Landscape architecture", "Sustainable building design"]
  },
  business: {
    desc: "Understanding how organizations, markets and money work: management, finance, marketing, entrepreneurship and economics.",
    subjects: "accounting, economics, statistics, marketing, management, finance",
    paths: ["Finance", "Marketing", "Accounting", "Entrepreneurship", "International business", "Economics"]
  },
  health: {
    desc: "Preparing for careers that care for people’s health. Programs are usually demanding and regulated differently in each country, so check what is needed to practice where you want to work.",
    subjects: "biology, chemistry, anatomy and physiology, biochemistry, ethics",
    paths: ["Medicine", "Nursing", "Pharmacy", "Public health", "Biomedical science", "Dentistry"]
  },
  energy: {
    desc: "Studying how to produce and use energy and protect the environment: renewable energy, sustainability and environmental science.",
    subjects: "chemistry, physics, ecology, earth science, energy systems, environmental policy",
    paths: ["Renewable energy", "Environmental science", "Sustainability and policy", "Climate science", "Water and resource management"]
  },
  psychology: {
    desc: "Studying how people think, feel and behave, with paths into counseling, research, education and human-centered design.",
    subjects: "research methods, statistics, cognitive and developmental psychology, social psychology, biology of behavior",
    paths: ["Clinical and counseling", "Educational psychology", "Neuroscience and cognition", "Organizational psychology", "User research and UX"]
  }
};


    // ===== SCHOLARSHIPS =====
// status: "open" (call is open), "soon" (expected soon), "closed" (this round closed, next not announced), "varies" (depends on the university or call)
// statusText: one short sentence about the date situation.
// deadline: "YYYY-MM-DD", or "" when there is no single date.
// fields: tags from GROUPS above, or "any". verified: the date you last checked the official page.
// who / covers: short text. how / notes: lists of short points. lastCall: what happened in the last round.
// Always confirm on the official page before applying.
const SCHOLARSHIPS = [
  {
    name: "Stipendium Hungaricum",
    org: "Tempus Public Foundation (Hungarian Government)",
    country: "Hungary", level: "Any", fields: ["any"], funding: "Full",
    status: "soon",
    statusText: "The official 2027/28 call is not published yet. Last year’s deadline was 15 January 2026 (14:00 CET), so mid-January 2027 is expected.",
    deadline: "2027-01-15",
    link: "https://stipendiumhungaricum.hu",
    verified: "2026-11-28",
    who: "Students from partner countries, including Mongolia, for bachelor’s, master’s and PhD programs.",
    how: [
      "Read the official call on stipendiumhungaricum.hu as soon as it is published",
      "In Mongolia the Ministry of Education runs the national selection (last year’s began on 5 November 2025), so watch moe.gov.mn too",
      "Apply online and follow your sending partner’s steps"
    ],
    covers: "Tuition, a monthly stipend and accommodation support. Confirm the amounts in the call.",
    notes: ["The 15 January 2027 date is expected, not confirmed. Check the official call before you plan around it."]
  },
  {
    name: "China: Youth of Excellence Scheme (master’s)",
    org: "Government of China · announced by Mongolia’s Ministry of Education",
    country: "China", level: "Master", fields: ["any"], funding: "Full",
    status: "open",
    statusText: "Announced on 27 November 2026. Apply by 29 March 2027, 23:59.",
    deadline: "2027-03-29",
    link: "https://studyinchina.csc.edu.cn",
    verified: "2026-11-28",
    who: "Applicants under 45 with a bachelor’s degree, at least 3 years of work experience, and a leadership role or international experience. Not for current school or undergraduate students.",
    how: [
      "Get a pre-admission letter from a Chinese university",
      "Apply in the CSC system as Type A, agency code 1563, programme “Youth of Excellence Scheme of China”"
    ],
    covers: "A fully funded two-year master’s taught in English: the first year in China, the second back home while you finish your thesis. 200 places.",
    notes: ["You must not have held a Chinese Government Scholarship before."]
  },
  {
    name: "Chinese Government Scholarship (CSC): through the embassy",
    org: "China Scholarship Council · Embassy of China in Mongolia",
    country: "China", level: "Any", fields: ["any"], funding: "Full",
    status: "soon",
    statusText: "We did not find the 2027/28 Mongolian notice yet. Last cycle’s call was announced in mid-November 2025.",
    deadline: "",
    link: "https://www.campuschina.org",
    verified: "2026-11-28",
    who: "Mongolian citizens (Type A), for bachelor’s, master’s and PhD.",
    how: [
      "Watch the Chinese Embassy in Mongolia and the Ministry of Education for the 2027/28 notice",
      "Prepare for a written exam and interview, which the embassy ran in past years",
      "Undergraduate applicants may need a CSCA score report"
    ],
    covers: "Tuition, accommodation, a living stipend and insurance.",
    lastCall: "2026–27: 220 places in total (138 continuing students and 82 new ones, 46 of them for bachelor’s degrees). Registration was extended to 4 February 2026."
  },
  {
    name: "Chinese Government Scholarship (CSC): apply to a university",
    org: "China Scholarship Council · Chinese universities",
    country: "China", level: "Any", fields: ["any"], funding: "Full",
    status: "varies",
    statusText: "Each university sets its own deadline.",
    deadline: "",
    link: "https://www.campuschina.org",
    verified: "2026-11-28",
    who: "International students who apply directly to a Chinese university (Type B), including Silk Road and high-level graduate programs.",
    how: [
      "Choose your universities",
      "Check each one’s international admissions page for its CSC deadline",
      "Example: Beijing Institute of Technology’s first round runs from 15 October 2026 to 15 February 2027"
    ],
    covers: "Tuition, accommodation, a living stipend and insurance. Confirm the details with each university."
  },
  {
    name: "Mongolian Government scholarships (via the Ministry of Education)",
    org: "Ministry of Education and Science of Mongolia",
    country: "Any", level: "Any", fields: ["any"], funding: "Varies",
    status: "varies",
    statusText: "New calls are announced one at a time, each with its own quota and deadline.",
    deadline: "",
    link: "https://moe.gov.mn",
    verified: "2026-11-28",
    who: "Mongolian citizens. Requirements differ for each call, such as grade averages, and work experience for master’s and PhD.",
    how: [
      "Follow the Ministry’s announcements at moe.gov.mn",
      "Apply for several calls through scholarship.esis.edu.mn"
    ],
    covers: "Varies by call.",
    lastCall: "Calls included Vietnam (15 places, bachelor’s to PhD, closed 1 June 2026), Romania (10 places, taught in Romanian with a preparatory year and a monthly stipend), China and Hungary."
  },
  {
    name: "Fulbright Foreign Student Program (Mongolia)",
    org: "U.S. Embassy in Mongolia · Fulbright",
    country: "United States", level: "Master", fields: ["any"], funding: "Full",
    status: "closed",
    statusText: "The 2027–28 call closed on 27 April 2026. The next call is expected in early 2027 but has not been announced.",
    deadline: "",
    link: "https://mn.usembassy.gov",
    verified: "2026-11-28",
    who: "Mongolian applicants for a master’s degree. You must also be admitted to a US university.",
    how: ["Watch the U.S. Embassy in Mongolia’s announcements", "Last year’s call opened in late January 2026"],
    covers: "A full scholarship for a master’s degree in the United States."
  },
  {
    name: "Australia Awards Scholarships (Mongolia)",
    org: "Australian Government (DFAT)",
    country: "Australia", level: "Master", fields: ["any"], funding: "Full",
    status: "closed",
    statusText: "The call for 2027 study closed on 30 April 2026. The next call is expected in early 2027 but has not been announced.",
    deadline: "",
    link: "https://www.dfat.gov.au",
    verified: "2026-11-28",
    who: "Mongolian citizens applying for a master’s, mainly in development-relevant fields. Last time you needed an Academic IELTS of 6.0 overall with at least 5.5 in each part (or an equivalent TOEFL iBT score).",
    how: ["Watch the Australia Awards Mongolia announcements", "For 2026 study the call opened on 1 February 2025"],
    covers: "A fully funded master’s degree."
  },
  {
    name: "Chevening Scholarships (Mongolia)",
    org: "UK Government (FCDO)",
    country: "United Kingdom", level: "Master", fields: ["any"], funding: "Funded",
    status: "closed",
    statusText: "Applications for 2027–28 closed on 6 October 2026. The next round has not been announced.",
    deadline: "",
    link: "https://www.chevening.org/scholarship/mongolia",
    verified: "2026-11-28",
    who: "Mongolian applicants for master’s study in the UK. Check the eligibility rules on the official page.",
    how: ["Watch chevening.org for the next round"],
    covers: "UK Government scholarships. Check the official page for exactly what is funded."
  },
  {
    name: "US university financial aid and merit scholarships",
    org: "Individual US universities",
    country: "United States", level: "Bachelor", fields: ["any"], funding: "Varies",
    status: "varies",
    statusText: "Each university sets its own financial aid rules and deadlines.",
    deadline: "",
    link: "https://educationusa.state.gov",
    verified: "2026-11-28",
    who: "International undergraduates applying to US universities.",
    how: [
      "Check every university’s international financial aid page",
      "Many universities require you to apply for aid together with your application",
      "EducationUSA offers free advising"
    ],
    covers: "Varies by university.",
    notes: ["There is no single national scholarship for international undergraduates in the US. Most funding comes from the universities themselves."]
  }
];

// ===== MAJOR TEST QUESTIONS =====
// Each question: [text, [ [answer, {major: points}], ... ]]
const QUESTIONS = [
  ["Your school asks you to run a community fair. Which job would you grab first?", [
    ["Build the fair’s website and ticket system", { cs: 3, engineering: 1 }],
    ["Study last year’s attendance numbers to plan stalls and staffing", { data: 3, business: 1 }],
    ["Design the layout of the grounds, the stage and the walking routes", { architecture: 3, engineering: 1 }],
    ["Handle the budget, the sponsors and the negotiations", { business: 3 }]]],
  ["A close friend is stressed before exams. What do you do?", [
    ["Ask how they feel and listen without trying to fix it", { psychology: 3, health: 1 }],
    ["Make a realistic study schedule from their deadlines and grades", { data: 2, business: 1 }],
    ["Check that they are sleeping, eating and not burning out", { health: 3, psychology: 1 }],
    ["Rearrange their desk and room so it is easier to focus", { architecture: 2, psychology: 1 }]]],
  ["Which problem would you enjoy working on for a whole month?", [
    ["Why does an app crash only on some phones?", { cs: 3 }],
    ["Which factors really predict whether a student passes a course?", { data: 2, psychology: 1 }],
    ["How can a bridge carry more weight with less steel?", { engineering: 3 }],
    ["How can a village in the Gobi run on solar and wind power?", { energy: 3, engineering: 1 }]]],
  ["In a science class, what do you like best?", [
    ["Writing code to simulate the experiment", { cs: 2, data: 2 }],
    ["Doing the lab work and measuring carefully", { engineering: 2, energy: 1, health: 1 }],
    ["Interpreting the results and deciding what they mean", { data: 2, psychology: 1 }],
    ["Linking the topic to real life, such as health or the environment", { health: 2, energy: 2 }]]],
  ["Which product would you most like to help make?", [
    ["A language-learning app that adapts to each student", { cs: 2, psychology: 1 }],
    ["A wearable that spots health problems early", { health: 2, engineering: 1 }],
    ["A school that stays warm in an Ulaanbaatar winter using very little energy", { architecture: 2, energy: 2 }],
    ["A delivery robot for city streets", { engineering: 3 }]]],
  ["When you start learning something new, what works best for you?", [
    ["Read the documentation, then break things by experimenting", { cs: 2, engineering: 1 }],
    ["Collect examples and compare them side by side", { data: 2, architecture: 1 }],
    ["Sketch, build a rough model and keep improving it", { architecture: 2, engineering: 2 }],
    ["Talk to people who already do it and ask lots of questions", { psychology: 2, business: 2 }]]],
  ["Which kind of numbers do you enjoy most?", [
    ["Huge datasets where you hunt for hidden patterns", { data: 3 }],
    ["Measurements and formulas that make something work", { engineering: 2, energy: 1 }],
    ["Money: profit, interest, prices and risk", { business: 3, data: 1 }],
    ["Doses, health statistics and lab results", { health: 3, data: 1 }]]],
  ["Some careers need six or more years of study, such as medicine and architecture. How do you feel about that?", [
    ["Fine, if it leads to a professional license I care about", { health: 2, architecture: 2 }],
    ["I prefer a shorter path, then learning on the job", { cs: 1, business: 2 }],
    ["I want to keep my options open and switch fields later", { business: 2, psychology: 1 }],
    ["I want deep specialist knowledge, even if it is hard", { engineering: 2, energy: 1, health: 1 }]]],
  ["Which weekend workshop would you sign up for?", [
    ["Intro to Python: build a small game", { cs: 3 }],
    ["Arduino and soldering: build a temperature sensor", { engineering: 2, energy: 1 }],
    ["Sketching and 3D modeling a house", { architecture: 3 }],
    ["How memory, motivation and habits work", { psychology: 3 }]]],
  ["Which news story would you read to the end?", [
    ["A chatbot passes a medical licensing exam", { cs: 2, health: 1, data: 1 }],
    ["Ulaanbaatar tests a new heating system to cut air pollution", { energy: 3, engineering: 1 }],
    ["A tiny startup grows into a billion-dollar company", { business: 3 }],
    ["A study finds teenagers sleep better when school starts later", { psychology: 2, health: 2 }]]],
  ["How do you feel about drawing and visual design?", [
    ["I love it and do it often", { architecture: 3 }],
    ["I can do it, but I prefer logic or numbers", { cs: 1, engineering: 1 }],
    ["I like using charts and sketches to explain ideas", { business: 1, psychology: 1 }],
    ["It is not really my thing", {}]]],
  ["A team project is going badly. What do you do?", [
    ["Find the technical problem and fix it", { cs: 2, engineering: 2 }],
    ["Check the plan and the numbers: who does what, and by when", { business: 2, data: 1 }],
    ["Talk to teammates one by one to find out what is wrong", { psychology: 3 }],
    ["Look after the team’s energy: breaks, food and mood", { health: 2, psychology: 1 }]]],
  ["Which tool would you most like to master?", [
    ["A programming language such as Python or C++", { cs: 2, data: 1 }],
    ["Statistics software and machine learning libraries", { data: 3 }],
    ["CAD, 3D modeling or drawing software", { architecture: 2, engineering: 2 }],
    ["Spreadsheets, financial models and presentations", { business: 3 }]]],
  ["What would make you proudest in ten years?", [
    ["Software or an AI product used by millions of people", { cs: 2, data: 1 }],
    ["A building, bridge or machine that people use every day", { engineering: 2, architecture: 2 }],
    ["A company or organization I built myself", { business: 3 }],
    ["Helping people recover, learn or feel better", { health: 2, psychology: 2 }]]],
  ["What bothers you most about the world today?", [
    ["Pollution and climate change", { energy: 3 }],
    ["People who cannot get good healthcare", { health: 3 }],
    ["People who cannot get good education or mental health support", { psychology: 3 }],
    ["Technology that is slow, insecure or hard to use", { cs: 2, data: 1 }]]],
  ["Which sentence sounds most like you?", [
    ["I like making things that run: code, devices and systems", { cs: 2, engineering: 2 }],
    ["I like finding the story hidden in the numbers", { data: 3 }],
    ["I like understanding people and what drives them", { psychology: 2, business: 1, health: 1 }],
    ["I like turning ideas into spaces, products and plans people can use", { architecture: 2, business: 1, engineering: 1 }]]],
  ["You can join one field trip. Which one?", [
    ["A wind and solar farm, including its control room", { energy: 3, engineering: 1 }],
    ["A hospital’s research lab", { health: 3, psychology: 1 }],
    ["A company’s data center and AI team", { cs: 2, data: 2 }],
    ["A famous building, guided by its architects", { architecture: 3 }]]],
  ["Pick a volunteer project for the summer.", [
    ["Clean up a river and plant trees", { energy: 3 }],
    ["Teach younger students to code", { cs: 2, psychology: 1 }],
    ["Help a small shop manage its money and its customers", { business: 3 }],
    ["Help design a safe, welcoming playground", { architecture: 2, psychology: 1, engineering: 1 }]]]
];
// ===== CURRENCY =====
// Prices are set in MNT. US dollar amounts are approximate and use this rate.
// Update mntPerUsd (and the date) whenever the exchange rate changes a lot.
const CURRENCY = { mntPerUsd: 3608, updated: "2026-11-28" };
function fmtMNT(n) { return n.toLocaleString("en-US") + " MNT"; }
function fmtUSD(n) { return "≈ $" + Math.round(n / CURRENCY.mntPerUsd).toLocaleString("en-US"); }

// ===== SERVICES AND PRICES =====
// price: number in MNT, or null to show "Ask for a price".
const SERVICES = [
  {
    name: "One-on-one counseling",
    price: 40000,  unit: "1 hour",
    desc: "A private session where you can ask anything about studying abroad: countries, universities, scholarships, majors, or what to do next.",
    includes: ["1-hour private session", "Ask anything you want", "Clear next steps for your situation"]
  },
  {
    name: "Essay revision",
    price: 20000, unit: "per essay",
    desc: "Feedback on your essay or personal statement so it sounds like you, reads clearly, and answers the question.",
    includes: ["Feedback on structure and clarity", "Suggestions to make it more personal", "Language and grammar polish"]
  },
  {
    name: "Interview preparation",
    price: 45000, unit: "per session",
    desc: "Practice for university or scholarship interviews, with honest feedback so you walk in prepared.",
    includes: ["Mock interview", "Feedback on your answers", "Tips for common questions"]
  },
  {
    name: "IELTS preparation",
    price: 150000, unit: "1 month",
    desc: "A focused one-month preparation program covering Listening, Reading, Writing and Speaking.",
    includes: ["One-month structured plan", "Practice for all four sections", "Feedback on your progress"]
  },
  {
    name: "Common App walkthrough",
    price: 50000, unit: "session",
    desc: "Learn how to fill out the Common App step by step, so you avoid mistakes and submit with confidence.",
    includes: ["Section-by-section guidance", "Help with activities and details", "Common mistakes to avoid"]
  },
  {
    name: "Complete college application",
    price: 288000, unit: "whole process",
    desc: "Guidance through the whole application process, from choosing where to apply to submitting. Best if you want one mentor beside you the entire way.",
    includes: ["Support at every stage of the process", "Essays, documents and deadlines", "Everything in the Application checklist"],
    featured: true
  }
];

// Extra services. Fill in a price when you decide it, or leave null.
const MORE_SERVICES = [
  { name: "Major and career direction", desc: "A session to talk through your major test results and compare fields.", price: null },
  { name: "Scholarship search session", desc: "Build a personal shortlist of scholarships that fit your profile and deadlines.", price: null },
  { name: "CV and resume review", desc: "Make your achievements clear and professional for applications.", price: null },
  { name: "Recommendation letter guidance", desc: "How to choose referees, ask well, and give them what they need.", price: null },
  { name: "Visa and pre-departure guidance", desc: "What to prepare before you leave, based on official guidance.", price: null }
];