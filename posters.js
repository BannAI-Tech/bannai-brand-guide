// Posters page: filterable gallery + lightbox. Language comes from script.js (window.brandLang, "langchange").

const APPS = {
  app: ["Your Finance Manager", "مديرك المالي"],
  "app-4": ["BannAi Offers", "عروض بناي"],
  bannai: ["BannAi", "بنّاي"],
};
const DIRS = { main: ["Outcome", "النتيجة"], problem: ["Problem first", "المشكلة أولاً"], bold: ["Bold", "جريء"] };
const LANGS = { ar: ["Arabic", "العربية"], en: ["English", "الإنجليزية"] };
const FMTS = { "4x5": ["Feed 4:5", "منشور 4:5"], "9x16": ["Story 9:16", "ستوري 9:16"] };
const UI = {
  all: ["All", "الكل"],
  app: ["App", "التطبيق"],
  dir: ["Direction", "الاتجاه"],
  lang: ["Language", "اللغة"],
  fmt: ["Format", "المقاس"],
  count: [(n) => `${n} posters`, (n) => `${n} ملصق`],
  empty: ["No posters match these filters.", "لا توجد ملصقات بهذه الاختيارات."],
};

const L = () => (window.brandLang === "ar" ? 1 : 0);
const tr = (pair) => pair[L()];

const state = { app: "all", dir: "all", lang: "all", fmt: "4x5" };
const groups = [
  { key: "app", options: APPS, all: true },
  { key: "dir", options: DIRS, all: true },
  { key: "lang", options: LANGS, all: true },
  { key: "fmt", options: FMTS, all: false },
];

const filtersEl = document.getElementById("filters");
const grid = document.getElementById("gallery-grid");
const countEl = document.getElementById("gal-count");
let visible = [];

function renderFilters() {
  filtersEl.replaceChildren();
  groups.forEach((g) => {
    const row = document.createElement("div");
    row.className = "filter-row";
    row.innerHTML = `<span class="filter-label">${tr(UI[g.key])}</span>`;
    const opts = g.all ? [["all", UI.all], ...Object.entries(g.options)] : Object.entries(g.options);
    opts.forEach(([value, label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (state[g.key] === value ? " active" : "");
      b.textContent = tr(label);
      b.setAttribute("aria-pressed", state[g.key] === value);
      b.addEventListener("click", () => {
        state[g.key] = value;
        renderFilters();
        renderGrid();
      });
      row.append(b);
    });
    filtersEl.append(row);
  });
}

function caption(p) {
  return `${tr(APPS[p.app])} · ${tr(DIRS[p.dir])} · ${tr(LANGS[p.lang])} · ${tr(FMTS[p.fmt])}`;
}

function renderGrid() {
  visible = window.POSTERS.filter((p) => ["app", "dir", "lang", "fmt"].every((k) => state[k] === "all" || p[k] === state[k]));
  grid.className = "gallery fmt-" + state.fmt;
  grid.replaceChildren();
  countEl.textContent = visible.length ? tr(UI.count)(visible.length) : tr(UI.empty);
  visible.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "poster-thumb";
    b.title = caption(p);
    b.innerHTML = `<img src="${p.thumb}" alt="${caption(p)}" loading="lazy" />`;
    b.addEventListener("click", () => openLb(i));
    grid.append(b);
  });
}

// ---------- lightbox ----------
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
const lbDl = document.getElementById("lb-dl");
let lbIndex = 0;
let lastFocus = null;

function showLb() {
  const p = visible[lbIndex];
  lbImg.src = p.src;
  lbImg.alt = caption(p);
  lbCap.textContent = caption(p);
  lbDl.href = p.src;
  lbDl.setAttribute("download", p.src.split("/").pop());
}
function openLb(i) {
  lbIndex = i;
  lastFocus = document.activeElement;
  showLb();
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lb-close").focus();
}
function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = "";
  lastFocus?.focus();
}
const step = (d) => {
  lbIndex = (lbIndex + d + visible.length) % visible.length;
  showLb();
};
// Visual direction of prev/next follows the page direction.
const rtl = () => document.documentElement.dir === "rtl";
document.getElementById("lb-close").addEventListener("click", closeLb);
document.getElementById("lb-prev").addEventListener("click", () => step(-1));
document.getElementById("lb-next").addEventListener("click", () => step(1));
lb.addEventListener("click", (e) => e.target === lb && closeLb());
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowRight") step(rtl() ? -1 : 1);
  if (e.key === "ArrowLeft") step(rtl() ? 1 : -1);
});

document.addEventListener("langchange", () => {
  renderFilters();
  renderGrid();
  if (!lb.hidden) showLb();
});
renderFilters();
renderGrid();
