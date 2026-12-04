// BannAi brand page: EN / AR switch, swatches, contrast checks, type tester, copy-to-clipboard.

// ---------- i18n ----------
// English lives in the HTML; Arabic lives here. Elements carry data-i18n="key".
const AR = {
  "doc.title": "دليل هوية بنّاي",
  "nav.logo": "الشعار",
  "nav.colors": "الألوان",
  "nav.type": "الخطوط",
  "nav.ui": "عناصر الواجهة",
  "nav.downloads": "التنزيلات",
  "hero.eyebrow": "دليل الهوية · الإصدار 1",
  "hero.title": 'دافئة، راسخة، <span class="accent">ومبنية لتدوم.</span>',
  "hero.lede":
    "الألوان والشعارات والخطوط التي تصنع شخصية بنّاي. الشعار مستوحى من الشُّرَف النجدية، خط الأسطح المتدرّج في المباني السعودية التقليدية، و«بنّاي» هو من يبني.",
  "logo.title": "الشعار",
  "logo.desc":
    "يجمع الشعار الكامل رمز الشُّرفة النجدية ونجمة الذكاء الاصطناعي مع الكتابة العربية واللاتينية. استخدم النسخة البنّية على الخلفيات الفاتحة، والنسخة الكريمية على الأخضر.",
  "cap.primary": "<strong>الأساسي</strong> · على الكريمي والفاتح",
  "cap.reversed": "<strong>المعكوس</strong> · على الأخضر",
  "cap.icon": "<strong>أيقونة التطبيق</strong> · للأيقونة المصغّرة والصور الرمزية والأحجام الصغيرة",
  "anatomy.title": "مكوّنات الشعار",
  "anatomy.1": "<strong>الشُّرفة النجدية</strong><p>خط السطح المتدرّج: البنّاء والحِرفة والمكان.</p>",
  "anatomy.2": "<strong>نجمة الذكاء الاصطناعي</strong><p>النجمة الذهبية رباعية الأطراف فوق الشُّرفة، وترمز للذكاء الاصطناعي.</p>",
  "anatomy.3": "<strong>الكتابة العربية</strong><p>«بنّاي» مرسومة خصيصاً. لا تُعِد كتابتها بأي خط.</p>",
  "anatomy.4": "<strong>الكتابة اللاتينية</strong><p>BannAi، وحرف A الكبير فيها يشير إلى الذكاء الاصطناعي.</p>",
  "usage.title": "الاستخدام",
  "rule.1": "<b>افعل:</b> اترك مساحة فارغة حول الشعار لا تقل عن ارتفاع النجمة.",
  "rule.2": "<b>افعل:</b> استخدم النسخة الكريمية على الأخضر أو أي خلفية داكنة.",
  "rule.3": "<b>لا تفعل:</b> لا تمطّ الشعار ولا تضغطه ولا تدوّره.",
  "rule.4": "<b>لا تفعل:</b> لا تغيّر ألوانه ولا تضعه على خلفية مزدحمة أو ضعيفة التباين.",
  "colors.title": "الألوان",
  "colors.desc":
    "أخضر وكريمي ونحاسي، في الوضع الفاتح فقط. الأخضر الداكن يحمل الهوية، والكريمي هو الخلفية، والنحاسي للتأكيد وباعتدال. اضغط على أي لون لنسخ قيمته.",
  "colors.core": "الألوان الأساسية",
  "colors.text": "ألوان النص",
  "colors.logo": "ألوان الشعار",
  "colors.note": "للشعار وأيقونة التطبيق فقط. لا تستخدمها في الواجهة.",
  "colors.proportion": "النِّسب",
  "prop.cream": "كريمي 60%",
  "prop.green": "أخضر 25%",
  "prop.sand": "رملي 10%",
  "colors.pairs": "أزواج التباين",
  "type.title": "الخطوط",
  "type.desc":
    "‏Thmanyah Sans للعربية وDM Sans للإنجليزية. العربية أولاً، وكل نص عربي يُكتب بخط Thmanyah، حتى داخل الصفحات الإنجليزية.",
  "type.arabic": "العربية",
  "type.english": "الإنجليزية",
  "type.tester": "جرّب الخط",
  "type.size": "الحجم",
  "type.weight": "الوزن",
  "type.scale": "المقاسات",
  "ui.title": "عناصر الواجهة",
  "ui.desc":
    "مسطّحة وبسيطة: ألوان صلبة، وزوايا متوسطة الاستدارة، وظلال خفيفة. بلا لمعان ولا نصوص متحركة. الحركة مكانها الخلفيات والحدود، وتتوقف كلها عند تفعيل تقليل الحركة.",
  "ui.light": "على الفاتح",
  "ui.green": "على الأخضر",
  "ui.beam": "الحدّ المتحرك",
  "ui.beamdesc": "الحركة الزخرفية الوحيدة على البطاقات: قوس نحاسي يدور حول حدود البطاقة المميّزة.",
  "ui.radius": "الزوايا والظلال",
  "ui.r-btn": "xl 14 · الأزرار",
  "ui.r-card": "2xl 18 · البطاقات",
  "dl.title": "التنزيلات",
  "dl.desc": "ملفات الشعار والخطوط ومتغيرات CSS، جاهزة للاستخدام في أي مشروع.",
  "dl.primary": "الشعار · الأساسي",
  "dl.reversed": "الشعار · المعكوس",
  "dl.icon": "أيقونة التطبيق",
  "dl.regular": "WOFF2 · عادي",
  "dl.bold": "WOFF2 · عريض",
  "dl.tokens": "متغيرات CSS",
  "dl.copy": "انسخ إلى الحافظة",
  "dl.deck": "عرض الهوية",
  "dl.deck.sub": "Google Slides ↗",
  "dl.posters": "ملصقات التطبيقات",
  "dl.posters.sub": "شاهد نظام الملصقات ←",
  footer: "بنّاي من Phoenix Techs · دليل الهوية",
  "nav.posters": "الملصقات",
  "nav.brand": "الهوية",
  // Posters page
  "p.nav.anatomy": "المكوّنات",
  "p.nav.directions": "الاتجاهات",
  "p.nav.formats": "المقاسات",
  "p.nav.rules": "القواعد",
  "p.nav.gallery": "المعرض",
  "p.hero.eyebrow": "ملصقات التطبيقات",
  "p.hero.title": 'نظام واحد، <span class="accent">لكل تطبيق.</span>',
  "p.hero.lede":
    "كل تطبيق في بنّاي يحصل على نفس نظام الملصقات: تصميم واحد، وثلاثة اتجاهات إبداعية، ومقاسان، بالعربية والإنجليزية. وما يميّز كل مجموعة هو شاشات التطبيق نفسه، مرسومة كبطاقات.",
  "p.hero.back": "→ العودة إلى دليل الهوية",
  "p.anatomy.title": "مكوّنات الملصق",
  "p.anatomy.desc": "خمسة أجزاء، بنفس الترتيب دائماً من الأعلى إلى الأسفل. وبلا زر دعوة لاتخاذ إجراء، أبداً.",
  "p.part.1": "<strong>شارة التطبيق</strong><p>شعار التطبيق واسمه داخل كبسولة، توضّح لمن هذا الملصق.</p>",
  "p.part.2": "<strong>الجملة الافتتاحية</strong><p>سطران بخط عريض يسمّيان مشكلة التاجر. والعبارة المميّزة بالكهرماني أو النحاسي مأخوذة حرفياً من العنوان.</p>",
  "p.part.3": "<strong>السطر التعريفي</strong><p>سطر قصير واحد: ماذا يقدّم التطبيق لصاحب المتجر.</p>",
  "p.part.4": "<strong>البطاقات المرسومة</strong><p>شاشات التطبيق الحقيقية مرسومة كبطاقات بيضاء: نفس الترتيب والعناوين والحالات، ببيانات متجر تجريبي. ولا لقطات شاشة أبداً.</p>",
  "p.part.5": "<strong>النطاق</strong><p><b>bannai.tech</b> بهدوء في الأسفل. ويضيف مقاس الستوري شارات المزايا فوقه مباشرة.</p>",
  "p.dir.title": "ثلاثة اتجاهات",
  "p.dir.desc": "كل مجموعة تُصمَّم بالاتجاهات الثلاثة. لكل اتجاه زاوية كتابة ومظهر خاص به، ويبقى التصميم والبطاقات المرسومة كما هي.",
  "p.dir.main": "النتيجة",
  "p.dir.main.look": "المظهر: الأخضر",
  "p.dir.main.desc": "النص كما هو في صفحة التطبيق: ماذا يكسب صاحب المتجر. تدرّج أخضر، وعنوان كريمي، وتمييز كهرماني.",
  "p.dir.problem": "المشكلة أولاً",
  "p.dir.problem.look": "المظهر: الكريمي",
  "p.dir.problem.desc": "يبدأ بالمشكلة التي يعيشها التاجر اليوم، بكلماته هو، ثم يجيب عنها بالتطبيق. خلفية كريمية بلمسات رملية ونحاسية، وعنوان أخضر داكن، وتمييز نحاسي.",
  "p.dir.bold": "جريء ومختصر",
  "p.dir.bold.look": "المظهر: الليلي",
  "p.dir.bold.desc": "أقل كلمات بأقوى أثر، وأفعال قوية، كأنه لوحة إعلانية. أغمق درجات الأخضر بتوهّج نحاسي وأخضر، والنص في جهة بداية القراءة.",
  "p.fmt.title": "المقاسات",
  "p.fmt.desc": "مقاسان من نفس التصميم، وكلاهما يُصدَّر بصيغة PNG بالحجم الكامل.",
  "p.fmt.feed": "منشور · 4:5",
  "p.fmt.feed.use": "منشورات إنستغرام وX ولينكدإن",
  "p.fmt.story": "ستوري · 9:16",
  "p.fmt.story.use": "الستوري وأغلفة الريلز والحالات",
  "p.rules.title": "القواعد",
  "p.rules.desc": "ما يلتزم به كل ملصق، وما لا يظهر في أي ملصق أبداً.",
  "p.rules.do": "افعل",
  "p.rules.dont": "لا تفعل",
  "p.do.1": "اكتب الجملة الافتتاحية بخط عريض على سطرين، مع عبارة مميّزة واحدة بالكهرماني أو النحاسي.",
  "p.do.2": "أعِد رسم شاشة التطبيق الحقيقية كبطاقات بيضاء: بترتيبها ونصوصها وحقولها وحالاتها.",
  "p.do.3": "املأ البطاقات ببيانات متجر تجريبي.",
  "p.do.4": "اجعل رسومات المنتجات غنية وملوّنة، ونوّع الألوان داخل البطاقة الواحدة.",
  "p.do.5": "اختصر أي نص يتجاوز حدود البطاقة.",
  "p.do.6": "اكتب بالعربية أولاً، بلغة التاجر السعودي الطبيعية، لا بترجمة.",
  "p.dont.1": "لا تستخدم لقطات شاشة من التطبيق.",
  "p.dont.2": "لا تضف زر دعوة لاتخاذ إجراء بأي شكل.",
  "p.dont.3": "لا تعرض بيانات تجار حقيقية: أسماء متاجر أو عملاء أو طلبات أو بريد أو شعارات.",
  "p.dont.4": "لا تستخدم صور أشخاص حقيقيين أو صور منتجات.",
  "p.dont.5": "لا ترسم عناصر أو تنبيهات غير موجودة في الشاشة الحقيقية.",
  "p.dont.6": "لا تذكر أرقاماً لا يذكرها نص التطبيق.",
  "p.gal.title": "المعرض",
  "p.gal.desc": "مجموعات ملصقات حقيقية صُمّمت لتطبيقات بنّاي. اضغط على أي ملصق لعرضه بالحجم الكامل.",
  "p.gal.download": "تنزيل",
  copied: "تم نسخ",
  fail: "غير كافٍ",
  large: "AA للنص الكبير",
};
const AR_TITLE = document.documentElement.dataset.titleAr || AR["doc.title"];
const EN = { "doc.title": document.title, copied: "Copied", fail: "Fail", large: "AA Large" };

const i18nEls = [...document.querySelectorAll("[data-i18n]")];
i18nEls.forEach((el) => (el.dataset.en = el.innerHTML));

let lang = "en";
const t = (key) => (lang === "ar" ? AR[key] : EN[key]) ?? key;

// ---------- color data ----------
const COLORS = {
  core: [
    { name: ["Brand Green", "الأخضر الأساسي"], token: "--brand", hex: "#1e3a2a", role: ["Primary surfaces, dark sections, buttons", "الأسطح الرئيسية والأقسام الداكنة والأزرار"] },
    { name: ["Green Dark", "الأخضر الداكن"], token: "--brand-dark", hex: "#14271c", role: ["Darkest green, footers", "أغمق درجة، للتذييل"] },
    { name: ["Green Hover", "أخضر التمرير"], token: "--brand-hover", hex: "#2a5a3c", role: ["Hover state for brand fills", "حالة التمرير على العناصر الخضراء"] },
    { name: ["Copper", "النحاسي"], token: "--accent-orange", hex: "#d98b3f", role: ["Accent on light backgrounds", "للتأكيد على الخلفيات الفاتحة"] },
    { name: ["Amber", "الكهرماني"], token: "--accent-orange-bright", hex: "#f3b55f", role: ["Accent on green / dark", "للتأكيد على الأخضر والداكن"] },
    { name: ["Copper Wash", "النحاسي الفاتح"], token: "--accent-orange-soft", hex: "#f4e4d1", role: ["Soft highlight backgrounds", "خلفيات التمييز الهادئة"] },
    { name: ["Cream", "الكريمي"], token: "--cream", hex: "#fbf7f0", role: ["Page background, text on green", "خلفية الصفحة والنص على الأخضر"] },
    { name: ["Sand", "الرملي"], token: "--sand", hex: "#f3ecdf", role: ["Secondary surface", "الأسطح الثانوية"] },
  ],
  text: [
    { name: ["Ink", "الحبر"], token: "--ink", hex: "#223229", role: ["Body text", "النص الأساسي"] },
    { name: ["Muted Ink", "الحبر الهادئ"], token: "--muted-ink", hex: "#5b6b5e", role: ["Secondary text", "النص الثانوي"] },
  ],
  logo: [
    { name: ["Earth", "الطيني"], token: "logo", hex: "#3A2E24", role: ["Logo lettering on light", "كتابة الشعار على الفاتح"] },
    { name: ["Sage", "المريمي"], token: "logo", hex: "#6F8C5E", role: ["Parapet symbol, icon background", "رمز الشُّرفة وخلفية الأيقونة"] },
    { name: ["Gold", "الذهبي"], token: "logo", hex: "#B8904E", role: ["AI spark", "نجمة الذكاء الاصطناعي"] },
    { name: ["Linen", "الكتّاني"], token: "logo", hex: "#F7F2E8", role: ["Logo on dark", "الشعار على الداكن"] },
  ],
};

const PAIRS = [
  [["Cream on Green", "كريمي على أخضر"], "#fbf7f0", "#1e3a2a"],
  [["Amber on Green", "كهرماني على أخضر"], "#f3b55f", "#1e3a2a"],
  [["Ink on Cream", "حبر على كريمي"], "#223229", "#fbf7f0"],
  [["Green on Sand", "أخضر على رملي"], "#1e3a2a", "#f3ecdf"],
  [["Muted on Cream", "هادئ على كريمي"], "#5b6b5e", "#fbf7f0"],
  [["Copper on Cream", "نحاسي على كريمي"], "#d98b3f", "#fbf7f0"],
];
const pick = (pair) => pair[lang === "ar" ? 1 : 0];

// ---------- color math ----------
const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const rating = (ratio) => (ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "large" : "fail");

// ---------- toast + clipboard ----------
const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
}
async function copy(text, label) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  showToast(`${t("copied")} ${label}`);
}

// ---------- swatches ----------
function renderSwatches() {
  document.querySelectorAll(".swatches").forEach((el) => {
    el.replaceChildren();
    COLORS[el.dataset.group].forEach((c) => {
      const [r, g, b] = hexToRgb(c.hex);
      const hex = c.hex.toUpperCase();
      const onColor = luminance(c.hex) > 0.4 ? "#223229" : "#fbf7f0";
      const btn = document.createElement("button");
      btn.className = "swatch";
      btn.type = "button";
      btn.title = hex;
      btn.innerHTML = `
        <span class="swatch-color" style="background:${c.hex};color:${onColor}" dir="ltr">${c.token.startsWith("--") ? c.token : ""}</span>
        <span class="swatch-info">
          <span class="swatch-name">${pick(c.name)}</span>
          <span class="swatch-role">${pick(c.role)}</span>
          <span class="swatch-codes" dir="ltr"><span class="hex">${hex}</span><span>rgb(${r} ${g} ${b})</span></span>
        </span>`;
      btn.addEventListener("click", () => copy(hex, hex));
      el.append(btn);
    });
  });
}

// ---------- contrast pairs ----------
const pairsEl = document.getElementById("pairs");
function renderPairs() {
  if (!pairsEl) return;
  pairsEl.replaceChildren();
  PAIRS.forEach(([label, fg, bg]) => {
    const ratio = contrast(fg, bg);
    const r = rating(ratio);
    const badge = r === "fail" || r === "large" ? t(r) : r;
    const div = document.createElement("div");
    div.className = "pair";
    div.style.cssText = `background:${bg};color:${fg}`;
    div.innerHTML = `
      <div class="pair-sample"><span lang="ar">بنّاي</span> · Aa</div>
      <div class="pair-meta"><span>${pick(label)} · <bdi>${ratio.toFixed(2)}:1</bdi></span><span class="badge ${r === "fail" ? "fail" : ""}">${badge}</span></div>`;
    pairsEl.append(div);
  });
}

// ---------- language switch ----------
const toggle = document.getElementById("lang-toggle");
function setLang(next) {
  lang = next;
  const ar = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.title = ar ? AR_TITLE : EN["doc.title"];
  i18nEls.forEach((el) => {
    el.innerHTML = ar ? AR[el.dataset.i18n] ?? el.dataset.en : el.dataset.en;
  });
  toggle.textContent = ar ? "English" : "العربية";
  toggle.lang = ar ? "en" : "ar";
  toggle.setAttribute("aria-label", ar ? "Switch to English" : "التبديل إلى العربية");
  renderSwatches();
  renderPairs();
  window.brandLang = lang;
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  try {
    localStorage.setItem("bannai-brand-lang", lang);
  } catch {}
}
toggle.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

// ---------- type tester (brand page only) ----------
if (document.getElementById("tester")) {
const tester = document.getElementById("tester");
const size = document.getElementById("t-size");
const sizeOut = document.getElementById("t-size-out");
const weight = document.getElementById("t-weight");
const SAMPLES = {
  ar: "اكتب فكرة تطبيقك، وبنّاي يبنيه لمتجرك.",
  en: "Describe your app idea, and BannAi builds it for your store.",
};
const WEIGHTS = { ar: ["400", "500", "700", "900"], en: ["400", "500", "700", "800"] };
let edited = false;
tester.addEventListener("input", () => (edited = true));

size.addEventListener("input", () => {
  tester.style.fontSize = `${size.value}px`;
  sizeOut.textContent = `${size.value}px`;
});
weight.addEventListener("change", () => (tester.style.fontWeight = weight.value));

document.querySelectorAll(".seg button").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("active", x === b));
    const f = b.dataset.font;
    const isAr = f === "ar";
    tester.classList.toggle("thmanyah", isAr);
    tester.classList.toggle("dmsans", !isAr);
    tester.lang = f;
    tester.dir = isAr ? "rtl" : "ltr";
    if (!edited) tester.textContent = SAMPLES[f];
    const prev = weight.selectedIndex;
    weight.innerHTML = WEIGHTS[f].map((w) => `<option value="${w}">${w}</option>`).join("");
    weight.selectedIndex = prev;
    tester.style.fontWeight = weight.value;
  })
);
}

// ---------- CSS tokens ----------
const tokenCss = `:root {
${[...COLORS.core, ...COLORS.text].map((c) => `  ${c.token}: ${c.hex};`).join("\n")}

  --font-ar: "Thmanyah Sans", ui-sans-serif, system-ui, sans-serif;
  --font-en: "DM Sans", "Thmanyah Sans", ui-sans-serif, system-ui, sans-serif;
  --radius: 0.625rem; /* buttons: calc(var(--radius) * 1.4) */
}`;
const tokensEl = document.getElementById("tokens");
if (tokensEl) {
  tokensEl.textContent = tokenCss;
  tokensEl.dir = "ltr";
  document.getElementById("copy-tokens").addEventListener("click", () => copy(tokenCss, "CSS"));
}

// ---------- active nav link ----------
const links = [...document.querySelectorAll('.topnav a[href^="#"]')];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

// ---------- initial language: ?lang=ar, then saved choice, then English ----------
let initial = new URLSearchParams(location.search).get("lang");
if (!initial) {
  try {
    initial = localStorage.getItem("bannai-brand-lang");
  } catch {}
}
setLang(initial === "ar" ? "ar" : "en");
