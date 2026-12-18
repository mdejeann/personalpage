import { asset } from "../lib/asset.js";
// Single source of truth for projects and experience/education entries.
// Every translatable field is { es, en }. Slugs become the routes
// /proyectos/:slug and /experiencia/:slug.

export const projects = [
  {
    slug: "escape-from-zona-sur",
    title: { es: "Escape From Zona Sur", en: "Escape From Zona Sur" },
    tag: { es: "En desarrollo", en: "In development" },
    live: true,
    featured: true,
    role: { es: "Proyecto personal · Desarrollo de juego", en: "Personal project · Game development" },
    period: { es: "En curso", en: "Ongoing" },
    sub: {
      es: "Extraction shooter en primera persona · Proyecto personal",
      en: "First-person extraction shooter · Personal project",
    },
    summary: {
      es: "Ambientado en la Zona Sur del Gran Buenos Aires. Arquitectura modular desacoplada: jugador, enemigos, inventario, audio y UI se comunican por señales a través de un EventBus central, sin referencias cruzadas.",
      en: "Set in the southern suburbs of Greater Buenos Aires. Decoupled, modular architecture: player, enemies, inventory, audio and UI communicate through signals via a central EventBus, with no cross-references.",
    },
    description: [
      {
        es: "Escape From Zona Sur es un extraction shooter en primera persona ambientado en la Zona Sur del Gran Buenos Aires, desarrollado en Godot 4 con GDScript.",
        en: "Escape From Zona Sur is a first-person extraction shooter set in the southern suburbs of Greater Buenos Aires, built in Godot 4 with GDScript.",
      },
      {
        es: "La arquitectura es modular y desacoplada: jugador, enemigos, inventario, audio y UI se comunican por señales a través de un EventBus central, sin referencias cruzadas entre sistemas.",
        en: "The architecture is modular and decoupled: player, enemies, inventory, audio and UI communicate through signals via a central EventBus, with no cross-references between systems.",
      },
    ],
    bullets: [
      { es: "IA de facciones con behavior trees (Beehave)", en: "Faction AI with behavior trees (Beehave)" },
      { es: "Inventario con peso y durabilidad, loot tables y audio espacial", en: "Inventory with weight and durability, loot tables and spatial audio" },
      { es: "Desarrollo organizado con siete agentes de GitHub Copilot, con contexto documentado por área", en: "Development organized with seven GitHub Copilot agents, each with documented context per area" },
    ],
    stack: ["Godot 4", "GDScript", "Beehave", "EventBus"],
    repo: "https://github.com/mdejeann/EscapeFromZonaSur",
    images: [],
  },
  {
    slug: "cumbrecert",
    title: { es: "CumbreCert", en: "CumbreCert" },
    tag: { es: "Web", en: "Web" },
    role: { es: "Desarrollo full-stack", en: "Full-stack development" },
    period: { es: "2025", en: "2025" },
    sub: {
      es: "Plataforma de certificación digital para senderistas",
      en: "Digital certification platform for hikers",
    },
    summary: {
      es: "Cursos por niveles con módulos de formación, exámenes online, seguimiento de progreso y certificado digital con QR verificable, más un panel de administración completo.",
      en: "Level-based courses with training modules, online exams, progress tracking and a digital certificate with a verifiable QR code, plus a full admin panel.",
    },
    description: [
      {
        es: "CumbreCert es una plataforma de certificación de senderismo y trekking en Argentina. Los usuarios estudian online cursos organizados por niveles, cada uno dividido en módulos de formación, rinden un examen de preguntas y, al aprobarlo, obtienen un certificado digital con un código QR único y verificable.",
        en: "CumbreCert is a hiking and trekking certification platform for Argentina. Users study level-based online courses, each split into training modules, take a question-based exam and, once they pass, receive a digital certificate with a unique, verifiable QR code.",
      },
      {
        es: "El sistema guarda el progreso de cada usuario por curso y por módulo, para retomar donde quedó.",
        en: "The system stores each user's progress per course and per module so they can pick up where they left off.",
      },
      {
        es: "Incluye un panel de administración con dashboard: conteo de usuarios, cursos, módulos, preguntas de examen, progreso de cursos y módulos y certificados emitidos, estado de la base de datos y tarjetas de acceso rápido para gestionar cursos, módulos, preguntas, usuarios y certificados.",
        en: "It includes an admin panel with a dashboard: counts of users, courses, modules, exam questions, course and module progress and issued certificates, database status, and quick-access cards to manage courses, modules, questions, users and certificates.",
      },
    ],
    bullets: [
      { es: "Cursos por niveles con módulos y examen de preguntas", en: "Level-based courses with modules and a question exam" },
      { es: "Seguimiento de progreso por curso y por módulo", en: "Progress tracking per course and per module" },
      { es: "Certificado digital con QR único verificable", en: "Digital certificate with a unique verifiable QR code" },
      { es: "Panel admin: usuarios, cursos, módulos, preguntas, certificados y estado de la base de datos", en: "Admin panel: users, courses, modules, questions, certificates and database status" },
    ],
    stack: ["React 19", "TypeScript", "tRPC", "Drizzle", "MySQL", "Vitest"],
    repo: "https://github.com/mdejeann/Cumbrecert",
    liveUrl: "https://cumbrecert-mdv3jupj.manus.space/",
    cover: asset("/img/cumbrecert-admin.webp"),
    images: [
      { src: asset("/img/cumbrecert-admin.webp"), alt: { es: "Dashboard del panel de administración de CumbreCert", en: "CumbreCert admin panel dashboard" } },
    ],
  },
  {
    slug: "balancin-tenaz",
    title: { es: "Balancín Manual TENAZ", en: "Balancín Manual TENAZ" },
    tag: { es: "Web", en: "Web" },
    role: { es: "Desarrollo full-stack", en: "Full-stack development" },
    period: { es: "2025", en: "2025" },
    sub: {
      es: "Sitio y panel de administración para un fabricante industrial",
      en: "Website and admin panel for an industrial manufacturer",
    },
    summary: {
      es: "Landing responsive con catálogo de productos y formulario de contacto, más un panel con autenticación por sesión, CRUD de productos con carga de imágenes y bandeja de consultas.",
      en: "Responsive landing page with product catalog and contact form, plus an admin panel with session auth, product CRUD with image upload and a contact inbox.",
    },
    description: [
      {
        es: "Sitio web para un fabricante industrial: landing responsive con catálogo de productos y formulario de contacto.",
        en: "Website for an industrial manufacturer: a responsive landing page with a product catalog and contact form.",
      },
      {
        es: "Incluye un panel de administración con autenticación por sesión, CRUD de productos con carga de imágenes y una bandeja para las consultas recibidas.",
        en: "It includes an admin panel with session authentication, product CRUD with image upload and an inbox for incoming inquiries.",
      },
    ],
    bullets: [],
    stack: ["Node.js", "Express", "SQLite", "Vanilla JS"],
    repo: "https://github.com/mdejeann/balancinmanual",
    images: [],
  },
  {
    slug: "juego-de-autos-procedural",
    title: { es: "Juego de autos con mapa procedural", en: "Procedurally generated racing game" },
    tag: { es: "FIUBA · 2025", en: "FIUBA · 2025" },
    role: { es: "Proyecto académico · FIUBA", en: "Academic project · FIUBA" },
    period: { es: "2025", en: "2025" },
    summary: {
      es: "Generación de grafos navegables y conexos para construir el entorno dinámicamente. Algoritmo A* para navegación de baja latencia, optimizando FPS y memoria. Ciclo de desarrollo con Scrum.",
      en: "Generated connected, navigable graphs to build the environment dynamically. A* for low-latency navigation, optimizing FPS and memory. Development cycle run with Scrum.",
    },
    description: [
      {
        es: "Juego de autos cuyo mapa se genera proceduralmente a partir de grafos navegables y conexos, construyendo el entorno de forma dinámica.",
        en: "A racing game whose map is generated procedurally from connected, navigable graphs, building the environment dynamically.",
      },
      {
        es: "La navegación usa el algoritmo A* para lograr baja latencia, optimizando FPS y uso de memoria. El ciclo de desarrollo se organizó con Scrum.",
        en: "Navigation uses the A* algorithm for low latency, optimizing FPS and memory usage. The development cycle was organized with Scrum.",
      },
    ],
    bullets: [],
    stack: ["A*", { es: "Grafos", en: "Graphs" }, "Scrum"],
    images: [],
  },
  {
    slug: "ml-vision-por-computadora",
    title: { es: "Machine Learning para visión por computadora", en: "Machine Learning for computer vision" },
    tag: { es: "ML · 2024", en: "ML · 2024" },
    role: { es: "Proyecto de machine learning", en: "Machine learning project" },
    period: { es: "2024", en: "2024" },
    summary: {
      es: "Dataset propio de imágenes de kiwi anotado a mano (bounding boxes y clases), preprocesamiento y aumento de datos, y evaluación de modelos de clasificación y detección de objetos, con flujos automatizados en Python y Shell.",
      en: "Custom kiwi fruit image dataset annotated by hand (bounding boxes and classes), preprocessing and data augmentation, and evaluation of image classification and object detection models, with workflows automated in Python and Shell.",
    },
    description: [
      {
        es: "Construcción de un dataset propio de imágenes de kiwi, anotado a mano con bounding boxes y clases.",
        en: "Built a custom kiwi fruit image dataset, annotated by hand with bounding boxes and classes.",
      },
      {
        es: "Preprocesamiento y aumento de datos, y evaluación de modelos de clasificación de imágenes y detección de objetos, con flujos automatizados en Python y Shell.",
        en: "Preprocessing and data augmentation, and evaluation of image classification and object detection models, with workflows automated in Python and Shell.",
      },
    ],
    bullets: [],
    stack: ["Python", "Shell", { es: "Detección de objetos", en: "Object detection" }],
    images: [],
  },
];

export const experience = [
  {
    slug: "promotor-tecnologia-playstation-aws",
    kind: "work",
    title: { es: "Promotor de Tecnología", en: "Technology Promoter" },
    org: "PlayStation / Amazon Web Services",
    period: { es: "Septiembre 2025", en: "September 2025" },
    summary: {
      es: "Demostraciones técnicas de PS5 y asistencia a usuarios en la creación de cuentas AWS e inscripción en cursos gratuitos, en un evento de tecnología masivo. Consultas en inglés y español.",
      en: "PS5 technical demos and helping users create AWS accounts and enroll in free courses at a large-scale tech event. Questions handled in English and Spanish.",
    },
    description: [
      {
        es: "Trabajé como promotor de tecnología para PlayStation y Amazon Web Services en un evento de tecnología masivo.",
        en: "I worked as a technology promoter for PlayStation and Amazon Web Services at a large-scale tech event.",
      },
      {
        es: "Hice demostraciones técnicas de PS5 y asistí a los asistentes en la creación de cuentas AWS y la inscripción en cursos gratuitos, respondiendo consultas en inglés y español.",
        en: "I ran PS5 technical demos and helped attendees create AWS accounts and enroll in free courses, answering questions in English and Spanish.",
      },
      {
        es: "Trabajar en Nerdearla fue una experiencia muy distinta a cualquier otro trabajo. Durante la jornada convivís con miles de personas que llegan con curiosidad por la tecnología, y tenés que explicar cosas complejas de forma clara, en pocos segundos y en dos idiomas. Eso te obliga a entender bien lo que mostrás y a adaptarte al interlocutor, desde un estudiante que recién empieza hasta un profesional con años de experiencia. Cada conversación era una pequeña clase, y aprendí muchísimo sobre comunicar tecnología sin perder precisión.",
        en: "Working at Nerdearla was a very different experience from any other job. All day you share the floor with thousands of people who come curious about technology, and you have to explain complex things clearly, in a few seconds and in two languages. That forces you to really understand what you are showing and to adapt to whoever is in front of you, from a student just starting out to a professional with years of experience. Every conversation was a small lesson, and I learned a lot about communicating technology without losing precision.",
      },
      {
        es: "Uno de los mayores valores fue el networking. Al estar en el mismo espacio que empresas como IBM, Valkyrie, Google y distintos bancos, pude conocer de primera mano cómo trabajan, qué perfiles buscan y qué temas los preocupan: nube, datos, seguridad, inteligencia artificial y procesos de selección. Charlar con sus equipos me dio una visión del mercado que no se consigue leyendo, y también abrió contactos profesionales que siguen vigentes.",
        en: "One of the biggest benefits was networking. Being in the same space as companies like IBM, Valkyrie, Google and several banks let me see first-hand how they work, what profiles they look for and what topics concern them: cloud, data, security, artificial intelligence and hiring processes. Talking with their teams gave me a view of the market that you do not get from reading, and it opened professional contacts that I still keep.",
      },
      {
        es: "Además, el trabajo en equipo bajo presión, con horarios largos, público cambiante y demostraciones que tienen que funcionar siempre, me enseñó a organizarme, a resolver problemas en el momento y a cuidar la experiencia de cada persona que se acerca. Son habilidades que aplico hoy en el desarrollo de software: escuchar primero, explicar con claridad y entregar algo que funcione.",
        en: "On top of that, working as a team under pressure, with long shifts, a changing audience and demos that always have to work, taught me to stay organized, solve problems on the spot and care about the experience of every person who comes over. These are skills I apply today in software development: listen first, explain clearly and deliver something that works.",
      },
    ],
    stack: ["AWS", "PS5", { es: "Atención bilingüe", en: "Bilingual support" }],
    cover: asset("/img/aws-builder-center.webp"),
    images: [
      { src: asset("/img/aws-builder-center.webp"), alt: { es: "Escenario del AWS Builder Center con el lema «Start here, go anywhere»", en: "AWS Builder Center stage with the motto “Start here, go anywhere”" } },
    ],
  },
  {
    slug: "desarrollador-web-fiuba",
    kind: "work",
    title: { es: "Desarrollador Web (Freelance)", en: "Web Developer (Freelance)" },
    org: "FIUBA",
    period: { es: "Marzo – Julio 2025", en: "March – July 2025" },
    summary: {
      es: "Plataforma web temática de Dungeons & Dragons para uso interno de la facultad, en equipo. Bases de datos SQL de usuarios, credenciales y personajes; autenticación y autorización; validación de API con Postman.",
      en: "Team-built Dungeons & Dragons-themed web platform for internal university use. SQL databases for users, credentials and characters; authentication and authorization; API validation with Postman.",
    },
    description: [
      {
        es: "Desarrollo en equipo de una plataforma web temática de Dungeons & Dragons para uso interno de la facultad.",
        en: "Team development of a Dungeons & Dragons-themed web platform for internal university use.",
      },
      {
        es: "Diseñé bases de datos SQL de usuarios, credenciales y personajes, implementé autenticación y autorización, y validé la API con Postman.",
        en: "Designed SQL databases for users, credentials and characters, implemented authentication and authorization, and validated the API with Postman.",
      },
    ],
    stack: ["SQL", "Postman", { es: "Autenticación", en: "Authentication" }, "API REST"],
    images: [],
  },
  {
    slug: "ingenieria-informatica-fiuba",
    kind: "edu",
    title: { es: "Ingeniería Informática", en: "B.Sc. in Computer Engineering" },
    org: "Universidad de Buenos Aires (FIUBA)",
    period: { es: "2024 – Presente", en: "2024 – Present" },
    summary: {
      es: "Cursando 3.er año. Materias relevantes: TDA, Paradigmas de la Programación y Modelación Numérica.",
      en: "Currently in 3rd year. Relevant coursework: Data Structures and Algorithms, Programming Paradigms and Numerical Modeling.",
    },
    description: [
      {
        es: "Cursando 3.er año de Ingeniería Informática en la Facultad de Ingeniería de la Universidad de Buenos Aires.",
        en: "Currently in the 3rd year of Computer Engineering at the School of Engineering, University of Buenos Aires.",
      },
      {
        es: "Materias relevantes: TDA, Paradigmas de la Programación y Modelación Numérica.",
        en: "Relevant coursework: Data Structures and Algorithms, Programming Paradigms and Numerical Modeling.",
      },
    ],
    stack: [{ es: "TDA", en: "Data Structures & Algorithms" }, { es: "Paradigmas de la Programación", en: "Programming Paradigms" }, { es: "Modelación Numérica", en: "Numerical Modeling" }],
    images: [],
  },
  {
    slug: "colegio-nacional-buenos-aires",
    kind: "edu",
    title: { es: "Bachiller Nacional", en: "High School Diploma (Bachiller Nacional)" },
    org: "Colegio Nacional de Buenos Aires (UBA)",
    period: { es: "2018 – 2023", en: "2018 – 2023" },
    summary: {
      es: "Egresado con mención en Ciencias Exactas, Ciencias Naturales e Ingeniería.",
      en: "Graduated with a specialization in Exact Sciences, Natural Sciences and Engineering.",
    },
    description: [
      {
        es: "Egresado del Colegio Nacional de Buenos Aires (UBA) con mención en Ciencias Exactas, Ciencias Naturales e Ingeniería.",
        en: "Graduated from Colegio Nacional de Buenos Aires (UBA) with a specialization in Exact Sciences, Natural Sciences and Engineering.",
      },
    ],
    stack: [{ es: "Ciencias Exactas", en: "Exact Sciences" }, { es: "Ciencias Naturales", en: "Natural Sciences" }, { es: "Ingeniería", en: "Engineering" }],
    images: [],
  },
];

// Photos from events not tied to a specific experience entry.
export const events = [];

// Client reviews. An entry is shown only once it has a real `name` and `quote`
// (the client's own words, shared with their OK). `photo` is optional: put the
// client's real photo (with permission) in public/img/reviews/; if it's missing,
// an initials avatar is shown instead.
export const testimonials = [
  {
    id: "peluqueria",
    name: "",
    business: { es: "Peluquería", en: "Barbershop" },
    project: { es: "Sitio web para mostrar sus cortes", en: "Website to showcase their haircuts" },
    quote: null, // { es: "…", en: "…" }
    photo: asset("/img/reviews/peluqueria.webp"),
  },
  {
    id: "ferreteria",
    name: "",
    business: { es: "Ferretería", en: "Hardware store" },
    project: { es: "Software para organizar el inventario", en: "Inventory management software" },
    quote: null,
    photo: asset("/img/reviews/ferreteria.webp"),
  },
  {
    id: "inmobiliaria",
    name: "",
    business: { es: "Inmobiliaria", en: "Real estate agency" },
    project: { es: "Herramienta para organizar costos de venta y alquiler", en: "Tool to organize sale and rental costs" },
    quote: null,
    photo: asset("/img/reviews/inmobiliaria.webp"),
  },
];
