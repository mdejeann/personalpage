import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// UI strings. Project / experience content lives in src/data/content.js.
const DICT = {
  es: {
    "skip": "Saltar al contenido",
    "nav.services": "Servicios",
    "nav.projects": "Proyectos",
    "nav.experience": "Experiencia",
    "nav.skills": "Habilidades",
    "nav.contact": "Contacto",
    "nav.main": "Principal",
    "theme": "Cambiar tema",

    "hero.lead": "Estudiante de 3.er año de Ingeniería Informática en la UBA. Construyo software web, juegos y proyectos de machine learning, con foco en arquitectura limpia y trabajo en equipo.",
    "hero.cta1": "Ver proyectos",
    "hero.cta2": "Contactame",
    "hero.degree": "Ingeniería Informática",

    "services.title": "Qué hago",
    "services.web.t": "Desarrollo web full-stack",
    "services.web.d": "Aplicaciones con frontend, API y base de datos: autenticación, paneles de administración, CRUD y validación de endpoints.",
    "services.ai.t": "IA y datos",
    "services.ai.d": "Preparación y anotación de datasets, preprocesamiento, clasificación de imágenes y detección de objetos con Python.",
    "services.games.t": "Juegos y algoritmos",
    "services.games.d": "Arquitecturas modulares en Godot 4, generación procedural, navegación con A* e IA con behavior trees.",

    "projects.title": "Proyectos",
    "projects.more": "Más en GitHub ↗",
    "link.repo": "Ver repositorio ↗",
    "link.live": "Ver demo en vivo ↗",
    "link.details": "Ver detalle →",

    "exp.title": "Experiencia y educación",
    "exp.work": "Experiencia",
    "exp.edu": "Educación",
    "exp.events": "Eventos y comunidad",

    "skills.title": "Habilidades",
    "skills.lang": "Lenguajes",
    "skills.tools": "Herramientas",
    "skills.ml": "Machine Learning",
    "skills.ml1": "Preparación de datasets",
    "skills.ml2": "Clasificación de imágenes",
    "chip.detection": "Detección de objetos",
    "skills.method": "Metodologías",
    "skills.m2": "Programación orientada a objetos",
    "skills.m3": "Testing de software",
    "skills.spoken": "Idiomas",
    "skills.s1": "Español · nativo",
    "skills.s2": "Inglés · intermedio-avanzado",
    "skills.s3": "Francés · básico",

    "contact.title": "Contacto",
    "contact.lead": "¿Tenés un proyecto en mente? Escribime y lo charlamos.",
    "cv.title": "Descargar CV",
    "footer.made": "Hecho a mano en Buenos Aires",

    "detail.back": "← Volver",
    "detail.backProjects": "← Volver a proyectos",
    "detail.backExp": "← Volver a experiencia",
    "detail.stack": "Tecnologías",
    "detail.highlights": "Destacados",
    "detail.gallery": "Galería",
    "detail.links": "Links",
    "detail.next": "Siguiente",
    "notfound.t": "Página no encontrada",
    "notfound.d": "La ruta que buscás no existe.",
    "hero.hi": "Hola, soy",
    "hero.pre": "Hago",
    "hero.r0": "aplicaciones web full-stack",
    "hero.r1": "modelos de visión por computadora",
    "hero.r2": "juegos en Godot 4",
    "hero.r3": "algoritmos sobre grafos",
    "stat.projects": "proyectos",
    "stat.year": "año de Ingeniería",
    "stat.yearSuffix": "°",
    "stat.langs": "lenguajes",
    "stat.spoken": "idiomas",
    "hero.now": "Ahora",
    "hero.nowText": "Desarrollando Escape From Zona Sur en Godot 4",
    "hero.local": "Buenos Aires",
    "hero.scroll": "Scroll",
    "nav.menu": "Abrir menú",
    "nav.close": "Cerrar menú",
    "cmd.open": "Buscar o ir a…",
    "cmd.placeholder": "Escribí un comando o buscá…",
    "cmd.sections": "Secciones",
    "cmd.projects": "Proyectos",
    "cmd.exp": "Experiencia y educación",
    "cmd.actions": "Acciones",
    "cmd.theme": "Cambiar tema claro / oscuro",
    "cmd.lang": "Switch to English",
    "cmd.copy": "Copiar email",
    "cmd.github": "Abrir GitHub",
    "cmd.linkedin": "Abrir LinkedIn",
    "cmd.cv": "Descargar CV",
    "cmd.empty": "Sin resultados",
    "cmd.hint": "↑↓ navegar · ↵ abrir · esc cerrar",
    "contact.big": "Hablemos",
    "contact.copy": "Copiar",
    "contact.copied": "¡Copiado!",
    "exp.kind.work": "Trabajo",
    "exp.kind.edu": "Educación",
    "footer.top": "Volver arriba ↑",
    "spk.es": "Español", "spk.en": "Inglés", "spk.fr": "Francés",
    "lvl.native": "Nativo", "lvl.ia": "Intermedio-avanzado", "lvl.basic": "Básico",
    "skills.lead": "Lo que uso para construir: del dato al deploy.",
    "projects.lead": "Juegos, plataformas web y machine learning. Cada uno tiene su página con el detalle.",
    "services.lead": "Tres áreas en las que trabajo, con proyectos reales detrás.",
    "exp.lead": "Trabajo, formación y comunidad.",
    "loader.loading": "cargando",
  },
  en: {
    "skip": "Skip to content",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.main": "Main",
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
    "link.repo": "View repository ↗",
    "link.live": "View live demo ↗",
    "link.details": "View details →",

    "exp.title": "Experience & education",
    "exp.work": "Experience",
    "exp.edu": "Education",
    "exp.events": "Events & community",

    "skills.title": "Skills",
    "skills.lang": "Languages",
    "skills.tools": "Tools",
    "skills.ml": "Machine Learning",
    "skills.ml1": "Dataset preparation",
    "skills.ml2": "Image classification",
    "chip.detection": "Object detection",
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

    "detail.back": "← Back",
    "detail.backProjects": "← Back to projects",
    "detail.backExp": "← Back to experience",
    "detail.stack": "Tech stack",
    "detail.highlights": "Highlights",
    "detail.gallery": "Gallery",
    "detail.links": "Links",
    "detail.next": "Next",
    "notfound.t": "Page not found",
    "notfound.d": "The route you're looking for doesn't exist.",
    "hero.hi": "Hi, I'm",
    "hero.pre": "I build",
    "hero.r0": "full-stack web apps",
    "hero.r1": "computer vision models",
    "hero.r2": "games in Godot 4",
    "hero.r3": "graph algorithms",
    "stat.projects": "projects",
    "stat.year": "year of Engineering",
    "stat.yearSuffix": "rd",
    "stat.langs": "languages",
    "stat.spoken": "spoken languages",
    "hero.now": "Now",
    "hero.nowText": "Building Escape From Zona Sur in Godot 4",
    "hero.local": "Buenos Aires",
    "hero.scroll": "Scroll",
    "nav.menu": "Open menu",
    "nav.close": "Close menu",
    "cmd.open": "Search or jump to…",
    "cmd.placeholder": "Type a command or search…",
    "cmd.sections": "Sections",
    "cmd.projects": "Projects",
    "cmd.exp": "Experience & education",
    "cmd.actions": "Actions",
    "cmd.theme": "Toggle light / dark theme",
    "cmd.lang": "Cambiar a español",
    "cmd.copy": "Copy email",
    "cmd.github": "Open GitHub",
    "cmd.linkedin": "Open LinkedIn",
    "cmd.cv": "Download CV",
    "cmd.empty": "No results",
    "cmd.hint": "↑↓ navigate · ↵ open · esc close",
    "contact.big": "Let's talk",
    "contact.copy": "Copy",
    "contact.copied": "Copied!",
    "exp.kind.work": "Work",
    "exp.kind.edu": "Education",
    "footer.top": "Back to top ↑",
    "spk.es": "Spanish", "spk.en": "English", "spk.fr": "French",
    "lvl.native": "Native", "lvl.ia": "Intermediate-advanced", "lvl.basic": "Basic",
    "skills.lead": "What I build with: from data to deploy.",
    "projects.lead": "Games, web platforms and machine learning. Each one has its own page with the details.",
    "services.lead": "Three areas I work in, with real projects behind them.",
    "exp.lead": "Work, education and community.",
    "loader.loading": "loading",
  },
};

const META = {
  es: { desc: "Portfolio de Matias Dejean: estudiante de Ingeniería Informática (FIUBA). Desarrollo de software, web, IA y datos." },
  en: { desc: "Portfolio of Matias Dejean: Computer Engineering student (FIUBA). Software, web, AI and data." },
};

export const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};

function initialLang() {
  const url = new URLSearchParams(window.location.search).get("lang");
  if (url === "es" || url === "en") return url;
  const saved = store.get("lang");
  if (saved === "es" || saved === "en") return saved;
  return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute("content", META[lang].desc);
    store.set("lang", lang);
  }, [lang]);

  const t = useCallback((key) => DICT[lang][key] ?? DICT.es[key] ?? key, [lang]);
  // Pick the right language from a { es, en } object (or return plain values as-is).
  const pick = useCallback((v) => (v && typeof v === "object" && "es" in v ? v[lang] ?? v.es : v), [lang]);

  const value = useMemo(() => ({ lang, setLang, t, pick }), [lang, t, pick]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
