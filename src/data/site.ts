export type Language = "es" | "en";

export type Experience = {
  role: string;
  company: string;
  period: string;
  homeSummary: string;
  highlights: string[];
};

export type Certification = {
  name: string;
  provider: string;
  year: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
};

export type ImpactMetric = {
  value: string;
  label: string;
  context: string;
};

export type EngineeringPrinciple = {
  title: string;
  doText: string;
  avoidText: string;
};

export const links = {
  github: "https://github.com/JesrigPineda",
  linkedin: "https://www.linkedin.com/in/jesrigpineda",
};

export const navItems = {
  es: [
    { label: "Proyectos", href: "/projects" },
    { label: "Experiencia", href: "/experience" },
    { label: "Sobre mí", href: "/about" },
    { label: "Notas", href: "/articles" },
    { label: "Contacto", href: "/contact" },
  ],
  en: [
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "About", href: "/about" },
    { label: "Notes", href: "/articles" },
    { label: "Contact", href: "/contact" },
  ],
} satisfies Record<Language, { label: string; href: string }[]>;

export const siteContent = {
  es: {
    header: {
      menu: "Menú",
      close: "Cerrar",
      home: "Ir al inicio",
      skip: "Ir al contenido",
      themeLight: "Activar modo claro",
      themeDark: "Activar modo oscuro",
      soundOn: "Activar sonidos sutiles",
      soundOff: "Desactivar sonidos",
    },
    intro: {
      words: ["Hola", "Hello", "Bonjour", "Ciao", "Olá", "Hallo", "こんにちは", "Jesrig."],
      skip: "Omitir",
    },
    commandPalette: {
      label: "Paleta de comandos",
      placeholder: "Buscar páginas, proyectos o acciones…",
      empty: "Sin resultados. Prueba con otra palabra.",
      hintMove: "mover",
      hintSelect: "abrir",
      hintClose: "cerrar",
      groups: { pages: "Páginas", projects: "Proyectos", actions: "Acciones" },
      items: {
        home: "Inicio",
        projects: "Proyectos",
        experience: "Experiencia y stack",
        about: "Sobre mí",
        articles: "Notas de ingeniería",
        contact: "Contacto",
        soundOn: "Activar sonidos sutiles",
        soundOff: "Desactivar sonidos",
        toggleLanguage: "Cambiar a inglés (EN)",
        darkMode: "Activar modo oscuro",
        lightMode: "Activar modo claro",
        replayIntro: "Repetir animación de inicio",
      },
    },
    hero: {
      name: "Jesrig Pineda",
      location: "México · Disponible remoto",
      roleTitle: "Software Engineer",
      specialties: "Backend · Integraciones · Automatización · IA aplicada",
      subheadline:
        "Diseño y conecto sistemas empresariales, APIs, webhooks y servicios cloud para operaciones reales — llevando ese mismo criterio determinista hacia la IA aplicada.",
      projectsCta: "Proyectos",
      contactCta: "Contacto",
    },
    narrative: {
      eyebrow: "Enfoque",
      title: "El software suele romperse en las fronteras entre sistemas.",
      paragraphs: [
        "Cuando una operación crece, el reto rara vez es construir otra interfaz: es lograr que Shopify, CRM, logística, facturación y servicios internos compartan datos confiables sin duplicados ni parches manuales.",
        "Durante cinco años en Alxedo (2021–2026) trabajé cerca de la operación diaria diseñando APIs, webhooks y servicios serverless. Hoy extiendo esa base hacia IA aplicada con herramientas acotadas y reglas de negocio en código.",
      ],
      moreAbout: "Más sobre cómo pienso",
    },
    projects: {
      eyebrow: "Proyectos seleccionados",
      title: "Propósito primero, arquitectura después.",
      description: "Tres prototipos personales con código público, diagramas y límites explícitos.",
      allProjects: "Ver todos los proyectos",
      viewCase: "Leer caso de estudio",
      prototype: "Prototipo personal",
      github: "GitHub",
      indexEyebrow: "Proyectos",
      indexTitle: "Software que explora confiabilidad, observabilidad e IA controlada.",
      indexIntro:
        "Estos proyectos son prototipos personales inspirados en problemas reales de integración y operación tecnológica. Cada caso diferencia claramente lo implementado de sus límites.",
      sectionPrototypes: "Prototipos personales públicos",
      githubFooter: "Ver todos mis repositorios y experimentos públicos en GitHub",
    },
    experienceHome: {
      eyebrow: "Evolución",
      title: "Cinco años aprendiendo donde el software toca la operación.",
      summary:
        "En Alxedo empecé apoyando APIs internas, pasé a diseñar más de 10 endpoints y optimizar costos cloud, y luego coordiné integraciones críticas entre ecommerce, CRM, logística y facturación. Lo que más aprendí: validar antes de persistir ahorra horas de caos operativo.",
      cta: "Ver historia y stack completo",
    },
    experiencePage: {
      eyebrow: "Experiencia",
      title: "Trayectoria profesional y capacidades técnicas.",
      intro:
        "Un recorrido centrado en desarrollo backend, integraciones entre plataformas empresariales, servicios cloud y mejora de procesos operativos.",
      timelineTitle: "Historial profesional",
      stackTitle: "Stack técnico",
      educationTitle: "Educación",
      certificationsTitle: "Certificaciones y formación",
    },
    aboutPage: {
      eyebrow: "Sobre mí",
      title: "Me interesa el punto donde el software toca la operación diaria.",
      intro:
        "Cuando varias herramientas dependen unas de otras, el trabajo no termina en una llamada HTTP. Hay que decidir qué validar en la frontera, cómo evitar duplicados, cómo diagnosticar un fallo y cómo dejar un sistema que otro ingeniero pueda mantener.",
      body: [
        "Soy Ingeniero en Sistemas Computacionales (Instituto Tecnológico de Acapulco) basado en México. Mi base está en Node.js, TypeScript, APIs REST, webhooks y servicios cloud en Google Cloud, Firebase y AWS (Cloud Practitioner).",
        "Actualmente busco oportunidades remotas en equipos de producto, SaaS B2B, ecommerce, fintech o logística donde pueda aportar en backend, integraciones, automatización e ingeniería de IA aplicada.",
      ],
      principlesEyebrow: "Criterio técnico",
      principlesTitle: "Cómo tomo decisiones (y qué evito).",
      doLabel: "Priorizo",
      avoidLabel: "Evito",
      ctaExperience: "Ver trayectoria completa",
      ctaProjects: "Explorar proyectos",
    },
    articlesPage: {
      eyebrow: "Notas de ingeniería",
      title: "Apuntes sobre integraciones, confiabilidad e IA aplicada.",
      intro:
        "Este espacio reúne notas técnicas sobre problemas reales de backend, webhooks, observabilidad y agentes controlados. Actualmente estoy preparando las primeras publicaciones.",
      statusLabel: "En preparación",
      upcomingTitle: "Notas en redacción",
      upcoming: [
        {
          title: "Webhooks sin duplicados: verificación HMAC, contratos Zod e idempotencia práctica",
          topic: "Integraciones · Confiabilidad",
        },
        {
          title: "Reglas de negocio fuera del prompt: cómo diseñar agentes con tool calling y handoff humano",
          topic: "IA aplicada · Arquitectura",
        },
      ],
      note: "Prefiero publicar notas basadas en implementación verificable antes que artículos genéricos.",
      ctaProjects: "Mientras tanto, explora los casos de estudio",
    },
    contactPage: {
      eyebrow: "Contacto",
      title: "¿Construimos sistemas que conecten mejor?",
      intro:
        "Estoy disponible para oportunidades remotas desde México en roles de Software Engineer, Integration Engineer, Automation Engineer o Applied AI Engineer.",
      availabilityLabel: "Disponibilidad",
      availabilityValue: "Remoto desde México · Tiempo completo o proyectos",
      focusLabel: "Áreas de enfoque",
      focusValue: "Backend · Integraciones · Automatización · Cloud · IA aplicada",
      channelsLabel: "Canales directos",
      linkedin: "Hablemos en LinkedIn",
      github: "Ver código en GitHub",
    },
    contactHome: {
      eyebrow: "Contacto",
      title: "Si tu equipo busca claridad operativa en backend, integraciones o IA aplicada, conversemos.",
      copy: "Disponible remoto desde México para roles de ingeniería en producto, SaaS B2B, ecommerce, fintech o logística.",
      primary: "Escribir / Contacto",
      linkedin: "LinkedIn",
    },
    footer: {
      tagline: "Software Engineer · Integrations · Automation · Applied AI",
      localTimeLabel: "México",
      replayIntro: "Intro",
    },
  },
  en: {
    header: {
      menu: "Menu",
      close: "Close",
      home: "Go to home",
      skip: "Skip to content",
      themeLight: "Activate light mode",
      themeDark: "Activate dark mode",
      soundOn: "Enable subtle sounds",
      soundOff: "Mute sounds",
    },
    intro: {
      words: ["Hello", "Hola", "Bonjour", "Ciao", "Olá", "Hallo", "こんにちは", "Jesrig."],
      skip: "Skip",
    },
    commandPalette: {
      label: "Command palette",
      placeholder: "Search pages, projects, or actions…",
      empty: "No results. Try another keyword.",
      hintMove: "navigate",
      hintSelect: "open",
      hintClose: "close",
      groups: { pages: "Pages", projects: "Projects", actions: "Actions" },
      items: {
        home: "Home",
        projects: "Projects",
        experience: "Experience & stack",
        about: "About",
        articles: "Engineering notes",
        contact: "Contact",
        soundOn: "Enable subtle sounds",
        soundOff: "Mute sounds",
        toggleLanguage: "Switch to Spanish (ES)",
        darkMode: "Activate dark mode",
        lightMode: "Activate light mode",
        replayIntro: "Replay intro animation",
      },
    },
    hero: {
      name: "Jesrig Pineda",
      location: "Mexico · Available remotely",
      roleTitle: "Software Engineer",
      specialties: "Backend · Integrations · Automation · Applied AI",
      subheadline:
        "I design and connect business systems, APIs, webhooks, and cloud services for real operations — bringing the same deterministic discipline into applied AI.",
      projectsCta: "Projects",
      contactCta: "Contact",
    },
    narrative: {
      eyebrow: "Approach",
      title: "Software usually breaks at the boundaries between systems.",
      paragraphs: [
        "When an operation grows, the hardest problem is rarely another UI screen — it is keeping Shopify, CRM, logistics, billing, and internal services consistent without duplicates or manual patches.",
        "Across five years at Alxedo (2021–2026), I worked close to daily operations designing APIs, webhooks, and serverless services. Today I extend that foundation into applied AI with scoped tools and business rules in code.",
      ],
      moreAbout: "More about how I think",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Purpose first, architecture second.",
      description: "Three personal prototypes with public code, architecture diagrams, and explicit boundaries.",
      allProjects: "View all projects",
      viewCase: "Read case study",
      prototype: "Personal prototype",
      github: "GitHub",
      indexEyebrow: "Projects",
      indexTitle: "Software exploring reliability, observability, and controlled AI.",
      indexIntro:
        "These projects are personal prototypes inspired by real integration and operations problems. Each case study separates implemented capabilities from explicit limits.",
      sectionPrototypes: "Public personal prototypes",
      githubFooter: "See all public repositories and experiments on GitHub",
    },
    experienceHome: {
      eyebrow: "Evolution",
      title: "Five years learning where software meets real operations.",
      summary:
        "At Alxedo I started supporting internal APIs, grew into designing 10+ endpoints and trimming cloud costs, and later led integrations across ecommerce, CRM, logistics, and billing. The biggest lesson: validating data at the boundary saves hours of operational friction.",
      cta: "Read full story & stack",
    },
    experiencePage: {
      eyebrow: "Experience",
      title: "Professional trajectory and technical capabilities.",
      intro:
        "A background focused on backend development, business system integrations, cloud services, and operational process improvement.",
      timelineTitle: "Work history",
      stackTitle: "Technical stack",
      educationTitle: "Education",
      certificationsTitle: "Certifications & training",
    },
    aboutPage: {
      eyebrow: "About",
      title: "I am interested in where software meets daily operations.",
      intro:
        "When multiple tools depend on each other, the work does not end at an HTTP call. You have to decide what to validate at the boundary, how to prevent duplicates, how to diagnose failures, and how to leave a system another engineer can maintain.",
      body: [
        "I hold a B.S. in Computer Systems Engineering (Instituto Tecnológico de Acapulco) and work remotely from Mexico. My foundation is Node.js, TypeScript, REST APIs, webhooks, and cloud services on Google Cloud, Firebase, and AWS (Cloud Practitioner).",
        "I am currently looking for remote opportunities on product, B2B SaaS, ecommerce, fintech, or logistics teams where I can contribute across backend, integrations, automation, and applied AI engineering.",
      ],
      principlesEyebrow: "Engineering judgment",
      principlesTitle: "How I make technical decisions (and what I avoid).",
      doLabel: "I prioritize",
      avoidLabel: "I avoid",
      ctaExperience: "View full experience",
      ctaProjects: "Explore projects",
    },
    articlesPage: {
      eyebrow: "Engineering notes",
      title: "Notes on integrations, reliability, and applied AI.",
      intro:
        "This space collects technical notes on real backend, webhook, observability, and controlled-agent problems. The first write-ups are currently in progress.",
      statusLabel: "In progress",
      upcomingTitle: "Upcoming notes",
      upcoming: [
        {
          title: "Duplicate-safe webhooks: HMAC verification, Zod contracts, and practical idempotency",
          topic: "Integrations · Reliability",
        },
        {
          title: "Business rules outside the prompt: designing agents with tool calling and human handoff",
          topic: "Applied AI · Architecture",
        },
      ],
      note: "I prefer publishing notes grounded in verifiable implementation rather than generic filler posts.",
      ctaProjects: "In the meantime, explore the case studies",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Let’s build systems that connect better.",
      intro:
        "Available for remote opportunities from Mexico in Software Engineer, Integration Engineer, Automation Engineer, or Applied AI Engineer roles.",
      availabilityLabel: "Availability",
      availabilityValue: "Remote from Mexico · Full-time or project engagements",
      focusLabel: "Focus areas",
      focusValue: "Backend · Integrations · Automation · Cloud · Applied AI",
      channelsLabel: "Direct channels",
      linkedin: "Message on LinkedIn",
      github: "View code on GitHub",
    },
    contactHome: {
      eyebrow: "Contact",
      title: "If your team values operational clarity in backend, integrations, or applied AI, let’s talk.",
      copy: "Available remotely from Mexico for engineering roles across product, B2B SaaS, ecommerce, fintech, or logistics.",
      primary: "Get in touch",
      linkedin: "LinkedIn",
    },
    footer: {
      tagline: "Software Engineer · Integrations · Automation · Applied AI",
      localTimeLabel: "Mexico",
      replayIntro: "Intro",
    },
  },
} satisfies Record<Language, unknown>;

export const impactMetrics = {
  es: [
    { value: "4–5", label: "Flujos críticos apoyados aprox.", context: "Alxedo · Integraciones" },
    { value: "~8–10 h", label: "Trabajo manual ahorrado / sem", context: "Alxedo · Automatización" },
    { value: "10+", label: "Endpoints REST y webhooks", context: "Alxedo · Software Engineer" },
    { value: "~18–25%", label: "Contribución a menor costo cloud", context: "Alxedo · Serverless" },
  ],
  en: [
    { value: "4–5", label: "Approx. critical workflows supported", context: "Alxedo · Integrations" },
    { value: "~8–10 hrs", label: "Approx. manual work saved / wk", context: "Alxedo · Automation" },
    { value: "10+", label: "REST API endpoints & webhooks", context: "Alxedo · Software Engineer" },
    { value: "~18–25%", label: "Contributed to lower cloud costs", context: "Alxedo · Serverless" },
  ],
} satisfies Record<Language, ImpactMetric[]>;

export const experience = {
  es: [
    {
      role: "IT Manager",
      company: "Alxedo",
      period: "ene. 2025 — ago. 2026",
      homeSummary: "Integraciones y automatización para ecommerce y operación tecnológica.",
      highlights: [
        "Diseñé e implementé integraciones entre Shopify, CRM, logística y facturación mediante APIs, Cloud Functions y Zapier.",
        "Apoyé aproximadamente 4–5 flujos críticos de operación; estas automatizaciones redujeron aproximadamente 8–10 horas semanales de trabajo manual.",
        "Construí servicios cloud y scripts para validar pedidos y clientes antes de que las inconsistencias afectaran la operación.",
        "Colaboré con Operaciones y Servicio al Cliente para definir reglas de negocio, métricas y controles transaccionales.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Alxedo",
      period: "mar. 2022 — ene. 2025",
      homeSummary: "Backend, integraciones y servicios serverless para sistemas internos.",
      highlights: [
        "Diseñé e integré más de 10 endpoints clave mediante APIs REST y webhooks entre Shopify, CRM y servicios internos.",
        "Construí servicios serverless y automatizaciones para procesamiento de eventos y validación de datos.",
        "Contribuí a una reducción aproximada de 18–25% en costos de infraestructura cloud.",
        "Desarrollé herramientas y reportes para seguimiento de pedidos, clientes y suscripciones.",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Alxedo",
      period: "sept. 2021 — feb. 2022",
      homeSummary: "Apoyo en desarrollo de software y APIs para necesidades internas.",
      highlights: [
        "Colaboré en el desarrollo de software y tareas relacionadas con APIs para necesidades internas del negocio.",
      ],
    },
    {
      role: "Web Developer",
      company: "Freelance",
      period: "ene. 2021 — dic. 2021",
      homeSummary: "Proyectos web para clientes independientes e integración de APIs.",
      highlights: [
        "Desarrollé proyectos web para clientes independientes, integrando APIs externas y mejoras funcionales.",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "Bemira MX",
      period: "jul. 2019 — dic. 2019",
      homeSummary: "Mantenimiento y evolución de aplicación web interna.",
      highlights: [
        "Mantuve y evolucioné una aplicación web interna con PHP, JavaScript, HTML y CSS.",
        "Depuré incidencias en producción e implementé nuevas funcionalidades en sprints ágiles.",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Bemira MX",
      period: "ene. 2019 — jun. 2019",
      homeSummary: "Prototipo móvil interno con Xamarin, C#, REST y PostgreSQL.",
      highlights: [
        "Participé en una iniciativa interna desarrollando un prototipo móvil funcional con Xamarin, C#, servicios RESTful y PostgreSQL.",
      ],
    },
  ],
  en: [
    {
      role: "IT Manager",
      company: "Alxedo",
      period: "Jan. 2025 — Aug. 2026",
      homeSummary: "Integrations and automation for ecommerce and technology operations.",
      highlights: [
        "Designed and implemented integrations between Shopify, CRM, logistics, and billing systems using APIs, Cloud Functions, and Zapier.",
        "Supported approximately 4–5 critical operational workflows; these automations reduced approximately 8–10 hours of manual work per week.",
        "Built cloud services and scripts to validate order and customer data before inconsistencies affected operations.",
        "Collaborated with Operations and Customer Service teams to define business rules, metrics, and transaction controls.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Alxedo",
      period: "Mar. 2022 — Jan. 2025",
      homeSummary: "Backend, integrations, and serverless services for internal systems.",
      highlights: [
        "Designed and integrated more than 10 key endpoints through REST APIs and webhooks connecting Shopify, CRM, and internal services.",
        "Built serverless services and automations for event processing and data validation.",
        "Contributed to an approximate 18–25% reduction in cloud infrastructure costs.",
        "Developed tools and reports for tracking orders, customers, and subscriptions.",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Alxedo",
      period: "Sep. 2021 — Feb. 2022",
      homeSummary: "Supported software development and API tasks for internal business needs.",
      highlights: [
        "Contributed to software and API-related development tasks for internal business needs.",
      ],
    },
    {
      role: "Web Developer",
      company: "Freelance",
      period: "Jan. 2021 — Dec. 2021",
      homeSummary: "Web projects for independent clients and external API integrations.",
      highlights: [
        "Delivered web projects for independent clients, integrating external APIs and functional improvements.",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "Bemira MX",
      period: "Jul. 2019 — Dec. 2019",
      homeSummary: "Maintenance and evolution of an internal company web application.",
      highlights: [
        "Maintained and evolved an internal web application using PHP, JavaScript, HTML, and CSS.",
        "Debugged production issues and implemented new functionality in agile sprints.",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Bemira MX",
      period: "Jan. 2019 — Jun. 2019",
      homeSummary: "Internal mobile prototype built with Xamarin, C#, REST, and PostgreSQL.",
      highlights: [
        "Participated in an internal innovation initiative building a functional mobile prototype with Xamarin, C#, RESTful services, and PostgreSQL.",
      ],
    },
  ],
} satisfies Record<Language, Experience[]>;

export const skillGroups = {
  es: [
    { title: "Backend", items: ["Node.js", "TypeScript", "JavaScript", "Express"] },
    { title: "Integración", items: ["REST APIs", "Webhooks", "Shopify", "CRM"] },
    { title: "Cloud", items: ["Google Cloud", "Cloud Functions", "Firebase", "Firestore", "AWS (Cloud Practitioner)"] },
    { title: "Datos", items: ["PostgreSQL", "SQL", "Firestore"] },
    { title: "Automatización", items: ["Zapier", "GitHub Actions"] },
    { title: "En evolución", items: ["Python", "n8n", "IA aplicada (LLMs y Tool Calling)"] },
  ],
  en: [
    { title: "Backend", items: ["Node.js", "TypeScript", "JavaScript", "Express"] },
    { title: "Integration", items: ["REST APIs", "Webhooks", "Shopify", "CRM"] },
    { title: "Cloud", items: ["Google Cloud", "Cloud Functions", "Firebase", "Firestore", "AWS (Cloud Practitioner)"] },
    { title: "Data", items: ["PostgreSQL", "SQL", "Firestore"] },
    { title: "Automation", items: ["Zapier", "GitHub Actions"] },
    { title: "Expanding", items: ["Python", "n8n", "Applied AI (LLMs & Tool Calling)"] },
  ],
} satisfies Record<Language, { title: string; items: string[] }[]>;

export const certifications = {
  es: [
    { name: "AWS Certified Cloud Practitioner", provider: "AWS", year: "2026" },
    { name: "Creación de agentes inteligentes con Google Cloud", provider: "Datapath", year: "2025" },
    { name: "Introducing Generative AI with AWS", provider: "Udacity", year: "2025" },
    { name: "Google Cloud Computing Foundations Certificate", provider: "Google", year: "2024" },
  ],
  en: [
    { name: "AWS Certified Cloud Practitioner", provider: "AWS", year: "2026" },
    { name: "Building Intelligent Agents with Google Cloud", provider: "Datapath", year: "2025" },
    { name: "Introducing Generative AI with AWS", provider: "Udacity", year: "2025" },
    { name: "Google Cloud Computing Foundations Certificate", provider: "Google", year: "2024" },
  ],
} satisfies Record<Language, Certification[]>;

export const education = {
  es: [
    { degree: "Ingeniería en Sistemas Computacionales", institution: "Instituto Tecnológico de Acapulco", period: "2014 — 2019" },
    { degree: "Front-End Web Development", institution: "OpenClassrooms", period: "2020 — 2021" },
  ],
  en: [
    { degree: "B.S. in Computer Systems Engineering", institution: "Instituto Tecnológico de Acapulco", period: "2014 — 2019" },
    { degree: "Front-End Web Development", institution: "OpenClassrooms", period: "2020 — 2021" },
  ],
} satisfies Record<Language, EducationItem[]>;

export const engineeringPrinciples = {
  es: [
    {
      title: "Contratos antes que parches",
      doText: "Validar firmas, esquemas y tipos en la frontera antes de persistir o disparar flujos.",
      avoidText: "Confiar en payloads externos sin validar y limpiar datos corruptos manualmente después.",
    },
    {
      title: "Reglas en código, no en prompts",
      doText: "Usar IA donde aporta comprensión o síntesis, manteniendo permisos, validaciones y estado en software determinista.",
      avoidText: "Delegar decisiones críticas de negocio al comportamiento impredecible de un modelo.",
    },
    {
      title: "Sistemas explicables",
      doText: "Logs estructurados, correlation IDs y flujos claros que otro ingeniero pueda operar sin adivinar.",
      avoidText: "Automatizaciones caja negra que nadie se atreve a tocar cuando fallan en producción.",
    },
  ],
  en: [
    {
      title: "Contracts before patches",
      doText: "Verifying signatures, schemas, and types at the boundary before persisting or triggering flows.",
      avoidText: "Trusting unvalidated external payloads and manually cleaning corrupted data afterward.",
    },
    {
      title: "Rules in code, not prompts",
      doText: "Using AI where synthesis or understanding helps, while keeping permissions, validations, and state deterministic.",
      avoidText: "Delegating critical business decisions to unpredictable model outputs.",
    },
    {
      title: "Explainable systems",
      doText: "Structured logs, correlation IDs, and clear flows another engineer can operate without guessing.",
      avoidText: "Black-box automations nobody dares to touch when they fail in production.",
    },
  ],
} satisfies Record<Language, EngineeringPrinciple[]>;
