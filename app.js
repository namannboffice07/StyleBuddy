const LOOKS = [
  {
    id: 1,
    title: "Sunday Matcha Run",
    category: "casual",
    emoji: "👕👖👟",
    bg: "bg-mint",
    summary: "Boxy white tee, relaxed light-wash denim, and retro runners.",
    items: ["Heavyweight boxy tee", "Relaxed straight jeans", "Canvas tote bag", "Retro sneakers"],
    tip: "Roll the cuffs once to show off statement socks."
  },
  {
    id: 2,
    title: "Gallery Hopping",
    category: "streetwear",
    emoji: "🧥🧢🥾",
    bg: "bg-lavender",
    summary: "Cropped utility jacket layered over a graphic hoodie and cargo pants.",
    items: ["Cropped utility jacket", "Washed charcoal hoodie", "Wide cargo trousers", "Chunky boots"],
    tip: "Add a contrasting beanie or cap for an instant focal point."
  },
  {
    id: 3,
    title: "Studio Creative",
    category: "office",
    emoji: "👔👖👞",
    bg: "bg-yellow",
    summary: "Unstructured linen blazer with pleated trousers and clean loafers.",
    items: ["Unstructured blazer", "Crisp poplin shirt", "Pleated wide trousers", "Leather loafers"],
    tip: "Keep the blazer unbuttoned for a relaxed editorial silhouette."
  },
  {
    id: 4,
    title: "Neon Rooftop",
    category: "party",
    emoji: "👗🕶️👠",
    bg: "bg-coral",
    summary: "Sleek satin midi slip paired with an oversized moto jacket.",
    items: ["Satin midi dress", "Oversized moto jacket", "Rectangular sunglasses", "Block-heel boots"],
    tip: "Mix metallic jewelry with bold sunglasses."
  },
  {
    id: 5,
    title: "Park Picnic",
    category: "casual",
    emoji: "🧶🩳👟",
    bg: "bg-yellow",
    summary: "Open-knit polo sweater with tailored shorts and classic low-tops.",
    items: ["Open-knit polo", "Tailored chino shorts", "Crossbody sling", "Low-top sneakers"],
    tip: "Tuck just the front edge of the knit for effortless structure."
  },
  {
    id: 6,
    title: "After-Hours Groove",
    category: "party",
    emoji: "🧥👕👞",
    bg: "bg-mint",
    summary: "Sheer-layer camp shirt over a ribbed tank with tailored black trousers.",
    items: ["Textured camp-collar shirt", "Ribbed tank top", "Tailored black trousers", "Derby shoes"],
    tip: "Leave two buttons undone at the top for a sharp evening drape."
  }
];

const savedIds = new Set();
let activeFilter = "all";

const navLinks = document.getElementById("navLinks");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const savedCountEl = document.getElementById("savedCount");
const lookbookGrid = document.getElementById("lookbookGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const lookModal = document.getElementById("lookModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

// Mobile nav toggle
hamburgerBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
});

// Render lookbook cards
function renderLookbook() {
  const filtered = activeFilter === "all"
    ? LOOKS
    : LOOKS.filter((look) => look.category === activeFilter);

  lookbookGrid.innerHTML = filtered
    .map((look) => {
      const isSaved = savedIds.has(look.id);
      return `
        <article class="look-card">
          <div class="look-banner ${look.bg}" aria-hidden="true">${look.emoji}</div>
          <div class="look-body">
            <span class="look-category">${look.category}</span>
            <h3>${look.title}</h3>
            <p>${look.summary}</p>
            <div class="look-actions">
              <button class="btn btn-white view-btn" data-id="${look.id}" type="button">
                Quick View
              </button>
              <button class="btn btn-yellow save-btn ${isSaved ? "saved" : ""}" data-id="${look.id}" type="button">
                ${isSaved ? "Saved ♥" : "Save ♡"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Filter buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderLookbook();
  });
});

// Lookbook card actions (event delegation)
lookbookGrid.addEventListener("click", (e) => {
  const saveBtn = e.target.closest(".save-btn");
  const viewBtn = e.target.closest(".view-btn");

  if (saveBtn) {
    const id = Number(saveBtn.dataset.id);
    if (savedIds.has(id)) {
      savedIds.delete(id);
    } else {
      savedIds.add(id);
    }
    savedCountEl.textContent = String(savedIds.size);
    renderLookbook();
  }

  if (viewBtn) {
    const id = Number(viewBtn.dataset.id);
    const look = LOOKS.find((item) => item.id === id);
    if (look) openModal(look);
  }
});

// Modal helpers
function openModal(look) {
  modalBody.innerHTML = `
    <span class="section-kicker ${look.bg}">${look.category.toUpperCase()}</span>
    <h2 id="modalTitle" style="margin: 10px 0 8px;">${look.title}</h2>
    <p style="margin: 0 0 14px;">${look.summary}</p>
    <h4 style="margin-bottom: 8px;">Key Pieces:</h4>
    <ul style="margin: 0 0 14px; padding-left: 20px;">
      ${look.items.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <div style="padding: 12px; background: var(--yellow); border: 2px solid var(--black); border-radius: 10px;">
      <strong>Stylist Tip:</strong> ${look.tip}
    </div>
  `;
  lookModal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => {
  lookModal.classList.add("hidden");
});

lookModal.addEventListener("click", (e) => {
  if (e.target === lookModal) lookModal.classList.add("hidden");
});

// Interactive Outfit Recommender
function generateRecommendation() {
  const occasion = document.getElementById("occasionSelect").value;
  const vibe = document.getElementById("vibeSelect").value;
  const weather = document.getElementById("weatherSelect").value;

  const match = LOOKS.find((l) => l.category === occasion) || LOOKS[0];
  const vibeLabel = {
    bold: "Bold & Vibrant",
    pastel: "Soft Pastels",
    monochrome: "Clean Monochrome"
  }[vibe];

  const weatherLayer = {
    warm: "Breathable fabrics, skip heavy outerwear",
    mild: "Add a light overshirt or unstructured blazer",
    cool: "Layer with a structured coat or chunky knit"
  }[weather];

  quizResult.innerHTML = `
    <div class="result-emoji" aria-hidden="true">${match.emoji}</div>
    <div class="result-info">
      <h3>Recommended: ${match.title}</h3>
      <p>${match.summary} <strong>Weather note:</strong> ${weatherLayer}.</p>
      <div class="result-tags">
        <span class="tag-pill">${match.category.toUpperCase()}</span>
        <span class="tag-pill">${vibeLabel}</span>
        <span class="tag-pill">${match.items[0]}</span>
      </div>
    </div>
    <button class="btn btn-yellow" id="resultQuickView" type="button">View Pieces</button>
  `;

  document.getElementById("resultQuickView").addEventListener("click", () => {
    openModal(match);
  });
}

quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  generateRecommendation();
});

// Initial render
renderLookbook();
generateRecommendation();
