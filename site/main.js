// Bilingual ES/EN. Spanish lives in the HTML (works without JS); English is here.
const EN = {
  "skip": "Skip to content",
  "nav.services": "Services",
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.contact": "Contact",
  "theme": "Toggle theme",

  "hero.lead": "Third-year Computer Engineering student at the University of Buenos Aires. I build web software, games and machine learning projects, with a focus on clean architecture and teamwork.",
  "hero.cta1": "See projects",
  "hero.cta2": "Get in touch",
  "hero.degree": "Computer Engineering",

  "services.title": "What I do",
  "services.web.t": "Full-stack web development",
  "services.web.d": "Applications with frontend, API and database: authentication, admin panels, CRUD and endpoint validation.",
  "services.ai.t": "AI & data",
  "services.ai.d": "Dataset preparation and annotation, preprocessing, image classification and object detection with Python.",
  "services.games.t": "Games & algorithms",
  "services.games.d": "Modular architectures in Godot 4, procedural generation, A* navigation and behavior-tree AI.",

  "projects.title": "Projects",
  "projects.more": "More on GitHub ↗",
  "tag.wip": "In development",
  "tag.web": "Web",
  "tag.fiuba": "FIUBA · 2025",
  "tag.ml": "ML · 2024",
  "link.repo": "View repository ↗",
  "chip.graphs": "Graphs",
  "chip.detection": "Object detection",

  "p.efzs.sub": "First-person extraction shooter · Personal project",
  "p.efzs.d": "Set in the southern suburbs of Greater Buenos Aires. Decoupled, modular architecture: player, enemies, inventory, audio and UI communicate through signals via a central EventBus, with no cross-references.",
  "p.efzs.b1": "Faction AI with behavior trees (Beehave)",
  "p.efzs.b2": "Inventory with weight and durability, loot tables and spatial audio",
  "p.efzs.b3": "Development organized with seven GitHub Copilot agents, each with documented context per area",

  "p.cc.sub": "Digital certification platform for hikers",
  "p.cc.d": "Users study training modules, take exams and earn a digital certificate with a verifiable QR code.",

  "p.bt.sub": "Website and admin panel for an industrial manufacturer",
  "p.bt.d": "Responsive landing page with product catalog and contact form, plus an admin panel with session auth, product CRUD with image upload and a contact inbox.",

  "p.race.t": "Procedurally generated racing game",
  "p.race.d": "Generated connected, navigable graphs to build the environment dynamically. A* for low-latency navigation, optimizing FPS and memory. Development cycle run with Scrum.",

  "p.ml.t": "Machine Learning for computer vision",
  "p.ml.d": "Custom kiwi fruit image dataset annotated by hand (bounding boxes and classes), preprocessing and data augmentation, and evaluation of image classification and object detection models, with workflows automated in Python and Shell.",

  "exp.title": "Experience & education",
  "exp.promo.when": "September 2025",
  "exp.promo.t": "Technology Promoter",
  "exp.promo.d": "PS5 technical demos and helping users create AWS accounts and enroll in free courses at a large-scale tech event. Questions handled in English and Spanish.",
  "exp.web.when": "March – July 2025",
  "exp.web.t": "Web Developer (Freelance)",
  "exp.web.d": "Team-built Dungeons & Dragons-themed web platform for internal university use. SQL databases for users, credentials and characters; authentication and authorization; API validation with Postman.",
  "edu.uba.when": "2024 – Present",
  "edu.uba.t": "B.Sc. in Computer Engineering",
  "edu.uba.d": "Currently in 3rd year. Relevant coursework: Data Structures and Algorithms, Programming Paradigms and Numerical Modeling.",
  "edu.cnba.t": "High School Diploma (Bachiller Nacional)",
  "edu.cnba.d": "Graduated with a specialization in Exact Sciences, Natural Sciences and Engineering.",

  "skills.title": "Skills",
  "skills.lang": "Languages",
  "skills.tools": "Tools",
  "skills.ml": "Machine Learning",
  "skills.ml1": "Dataset preparation",
  "skills.ml2": "Image classification",
  "skills.method": "Methodologies",
  "skills.m2": "Object-oriented programming",
  "skills.m3": "Software testing",
  "skills.spoken": "Spoken languages",
  "skills.s1": "Spanish · native",
  "skills.s2": "English · intermediate-advanced",
  "skills.s3": "French · basic",

  "contact.title": "Contact",
  "contact.lead": "Have a project in mind? Let's talk.",
  "cv.title": "Download CV",
  "footer.made": "Handmade in Buenos Aires",
};

const META = {
  es: { title: "Matias Dejean — MDG Digital & Software Solutions",
        desc: "Portfolio de Matias Dejean: estudiante de Ingeniería Informática (FIUBA). Desarrollo de software, web, IA y datos." },
  en: { title: "Matias Dejean — MDG Digital & Software Solutions",
        desc: "Portfolio of Matias Dejean: Computer Engineering student (FIUBA). Software, web, AI and data." },
};

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};

// Capture Spanish originals from the DOM once.
const nodes = [...document.querySelectorAll("[data-i18n]")];
const ES = {};
nodes.forEach((el) => { ES[el.dataset.i18n] ??= el.textContent; });
const ariaNodes = [...document.querySelectorAll("[data-i18n-aria]")];
const ES_ARIA = {};
ariaNodes.forEach((el) => { ES_ARIA[el.dataset.i18nAria] = el.getAttribute("aria-label"); });

function setLang(lang) {
  const dict = lang === "en" ? EN : ES;
  nodes.forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  ariaNodes.forEach((el) => {
    const k = el.dataset.i18nAria;
    el.setAttribute("aria-label", lang === "en" ? EN[k] : ES_ARIA[k]);
  });
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  document.querySelector('meta[name="description"]').setAttribute("content", META[lang].desc);
  document.querySelectorAll("[data-lang]").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.querySelectorAll("[data-cv-lang]").forEach((d) => { d.hidden = d.dataset.cvLang !== lang; });
  store.set("lang", lang);
}

document.querySelectorAll("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => setLang(b.dataset.lang)));

const urlLang = new URLSearchParams(location.search).get("lang");
const initial = ["es", "en"].includes(urlLang) ? urlLang
  : store.get("lang") || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
setLang(initial);

// Theme
const root = document.documentElement;
const savedTheme = store.get("theme");
if (savedTheme) root.dataset.theme = savedTheme;
document.querySelector(".theme-toggle").addEventListener("click", () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  store.set("theme", root.dataset.theme);
});

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
if ("IntersectionObserver" in window) {
  const targets = document.querySelectorAll(".card, .project, .timeline li, .skills > div, .contact-item");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  targets.forEach((t) => { t.classList.add("reveal"); io.observe(t); });
}
