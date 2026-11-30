const scholarships = [
  {
    name: "Хятдын Засгийн Газрын Тэтгэлэг",
    country: "Хятад",
    description: "Хятадын Засгийн Газрын Тэтгэлэг нь Хятад улсад суралцах хүсэлтэй оюутнуудад зориулсан тэтгэлэг юм. Энэ тэтгэлэг нь сургалтын төлбөр, амьдрах зардал, эрүүл мэндийн даатгал зэрэг зардлыг хамардаг.",
    level: "Bachelor",
    deadline: "2027.01 - 2027.02",
    link: "https://www.csc.edu.cn/studyinchina/scholarshipdetailen.aspx?cid=97&id=182"

  },
  {
    name: "Тухайн сургуулийн тэтгэлэг",
    country: "Хятад",
    description: "Хятадын их дээд сургуулиуд нь олон улсын оюутнуудад зориулсан тэтгэлэгийн хөтөлбөрүүдийг санал болгодог. Эдгээр тэтгэлэгүүд нь сургалтын төлбөр, амьдрах зардал, ном сурах бичгийн зардлыг хамардаг.",
    level: "Master",
    deadline: "2027.01 - 2027.02",
    link: "https://www.csc.edu.cn/studyinchina/scholarshipdetailen.aspx?cid=97&id=182"
  }
];

const list = document.getElementById("list");
const levelFilter = document.getElementById("levelFilter");
const countryFilter = document.getElementById("countryFilter");
const fieldFilter = document.getElementById("fieldFilter");

function render(items) {
  list.innerHTML = "";

  if (items.length === 0) {
    list.innerHTML = "<p>No scholarships match these filters yet.</p>";
    return;
  }

  for (const s of items) {
    list.innerHTML += `
      <div class="card">
        <strong>${s.name}</strong>
        <p>${s.country} · ${s.level} · Deadline: ${s.deadline}</p>
        <a href="${s.link}" target="_blank">Learn more</a>
      </div>
    `;
  }
}

function applyFilters() {
  const chosenLevel = levelFilter.value;
  const chosenCountry = countryFilter.value;
  const chosenField = fieldFilter.value;
  const today = new Date();

  const result = scholarships.filter(function (s) {
    if (new Date(s.deadline) < today) {
      return false;
    }
    if (chosenLevel !== "" && s.level !== chosenLevel) {
      return false;
    }
    if (chosenCountry !== "" && s.country !== chosenCountry && s.country !== "Any") {
      return false;
    }
    if (chosenField !== "" && !s.fields.includes(chosenField) && !s.fields.includes("any")) {
      return false;
    }
    return true;
  });

  render(result);
}

levelFilter.addEventListener("change", applyFilters);
countryFilter.addEventListener("change", applyFilters);
fieldFilter.addEventListener("change", applyFilters);

// If the URL contains ?field=computing, select that field automatically
const params = new URLSearchParams(window.location.search);
const fieldFromUrl = params.get("field");
if (fieldFromUrl) {
  fieldFilter.value = fieldFromUrl;
}

applyFilters();
