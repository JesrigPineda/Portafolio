export type Language = "es" | "en";

export type Experience = {
  role: string;
  company: string;
  period: string;
  homeSummary: string;
  highlights: string[];
};

export type CareerGroup = {
  company: string;
  period: string;
  context: string;
  roles: {
    role: string;
    period: string;
    highlights: string[];
  }[];
};

export type AiPracticeItem = {
  title: string;
  description: string;
};

export type Certification = {
  name: string;
  provider: string;
  year: string;
  credentialUrl?: string;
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
    { label: "Contacto", href: "/#contact" },
  ],
  en: [
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/#contact" },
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
        "Conecto sistemas, personas y procesos mediante software confiable que reduce fricción operativa — combinando backend, nube e IA aplicada con impacto medible.",
      projectsCta: "Proyectos",
      contactCta: "Contacto",
    },
    narrative: {
      eyebrow: "Propuesta de valor",
      title: "De construir software a hacer que los sistemas trabajen juntos.",
      paragraphs: [
        "Antes de escribir código, me importa entender qué operación se detiene si un flujo falla. Mi fortaleza está en conectar las piezas necesarias — APIs, webhooks, datos, nube y reglas de negocio — para que la información circule sin fricción manual.",
        "Uso la IA para prototipar más rápido; la arquitectura, las validaciones y la firma siguen siendo mías. Diseño servicios que otro ingeniero pueda diagnosticar, mantener y evolucionar después de su entrega.",
      ],
      coreStackLabel: "Casi siempre a la mano",
      moreAbout: "Cómo pienso y trabajo",
    },
    projects: {
      eyebrow: "Proyectos seleccionados",
      title: "Propósito primero, arquitectura después.",
      description: "Demostraciones técnicas públicas con código, decisiones de ingeniería y límites explícitos.",
      allProjects: "Explorar galería visual",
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
      title: "De construir interfaces a sostener operaciones críticas.",
      summary:
        "Mi carrera evolucionó de aplicaciones web e interfaces hacia la arquitectura de integraciones, servicios cloud y liderazgo técnico cerca del negocio.",
      stages: [
        {
          period: "2019 — 2021",
          title: "Fundamentos y aplicaciones web",
          detail: "Desarrollo full stack, mantenimiento en producción, prototipos REST/PostgreSQL y soluciones web para clientes independientes.",
        },
        {
          period: "2021 — 2025",
          title: "Backend, APIs y servicios cloud",
          detail: "Integración de plataformas de ecommerce, CRM y servicios internos mediante APIs REST, webhooks, serverless y optimización de costos.",
        },
        {
          period: "2025 — Hoy",
          title: "Integraciones, liderazgo técnico e IA aplicada",
          detail: "Continuidad de flujos críticos, validación de datos, colaboración con áreas de negocio y evolución hacia AWS e IA aplicada.",
        },
      ],
      cta: "Ver historial completo y stack",
    },
    experiencePage: {
      eyebrow: "Experiencia",
      title: "Trayectoria profesional y capacidades técnicas.",
      intro:
        "Un recorrido centrado en desarrollo backend, integraciones entre plataformas empresariales, servicios cloud y mejora de procesos operativos.",
      timelineTitle: "Historial profesional",
      stackTitle: "Stack técnico",
      aiTitle: "Cómo trabajo con IA",
      aiSubtitle: "La IA acelera la exploración y el prototipado; el criterio de arquitectura, los contratos y la verificación siguen siendo ingeniería determinista.",
      educationTitle: "Educación",
      certificationsTitle: "Certificaciones y credenciales",
      verifyCredential: "Ver credencial",
    },
    aboutPage: {
      eyebrow: "Sobre mí",
      title: "Me interesa el punto donde convergen software, nube y negocio.",
      intro:
        "Soy ingeniero en Sistemas Computacionales y desarrollador de software mexicano. Disfruto entender cómo funciona una operación, detectar dónde se pierde tiempo o información y construir software confiable que simplifique el trabajo de los equipos.",
      body: [
        "A lo largo de mi trayectoria pasé de desarrollar aplicaciones web a diseñar integraciones, validaciones de datos y automatizaciones que sostienen procesos reales de ecommerce, CRM, logística y facturación. Asumir responsabilidades de gestión tecnológica me enseñó que cada decisión técnica impacta directamente a las personas que operan el sistema.",
        "Hoy sigo profundizando en backend, arquitectura cloud (GCP y AWS) e inteligencia artificial aplicada — buscando integrarme a equipos de producto orientados a resultados donde el software genere impacto tangible.",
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
      title: "Si tu equipo busca un ingeniero que conecte tecnología con resultados operativos, conversemos.",
      copy: "Disponible remoto desde México para equipos de producto en SaaS B2B, fintech, ecommerce, logística o retail.",
      primary: "Hablemos en LinkedIn",
      linkedin: "LinkedIn",
    },
    footer: {
      tagline: "Software Engineer · Backend · Integraciones · Automatización · IA aplicada",
      localTimeLabel: "México",
      sound: "Sonido",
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
        "I connect systems, people, and processes through reliable software that removes operational friction — combining backend, cloud, and applied AI with measurable impact.",
      projectsCta: "Projects",
      contactCta: "Contact",
    },
    narrative: {
      eyebrow: "Value proposition",
      title: "From building software to making systems work together.",
      paragraphs: [
        "Before writing code, I want to understand which team stalls if a workflow breaks. My strength is connecting the right pieces — APIs, webhooks, data, cloud, and business rules — so information flows without manual glue.",
        "I use AI to prototype faster; architecture, validations, and final sign-off remain mine. I design services another engineer can diagnose, maintain, and evolve after handoff.",
      ],
      coreStackLabel: "Usually at hand",
      moreAbout: "How I think and work",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Purpose first, architecture second.",
      description: "Public technical demonstrations with source code, engineering decisions, and explicit boundaries.",
      allProjects: "Explore visual gallery",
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
      title: "From building interfaces to sustaining critical operations.",
      summary:
        "My career evolved from web applications and UI work into integration architecture, cloud services, and technical leadership close to the business.",
      stages: [
        {
          period: "2019 — 2021",
          title: "Foundations & web applications",
          detail: "Full-stack maintenance in production, REST/PostgreSQL prototypes, and tailored web solutions for independent clients.",
        },
        {
          period: "2021 — 2025",
          title: "Backend, APIs & cloud services",
          detail: "Connecting ecommerce, CRM, and internal platforms via REST APIs, webhooks, serverless workflows, and cloud cost efficiency.",
        },
        {
          period: "2025 — Present",
          title: "Integrations, technical leadership & Applied AI",
          detail: "Operational workflow continuity, pre-transfer data validation, cross-team alignment, and expansion into AWS and applied AI.",
        },
      ],
      cta: "View full history & stack",
    },
    experiencePage: {
      eyebrow: "Experience",
      title: "Professional trajectory and technical capabilities.",
      intro:
        "A background focused on backend development, business system integrations, cloud services, and operational process improvement.",
      timelineTitle: "Work history",
      stackTitle: "Technical stack",
      aiTitle: "How I work with AI",
      aiSubtitle: "AI speeds up exploration and prototyping; architecture judgment, contracts, and verification stay deterministic engineering.",
      educationTitle: "Education",
      certificationsTitle: "Certifications & credentials",
      verifyCredential: "Verify credential",
    },
    aboutPage: {
      eyebrow: "About",
      title: "I care about where software, cloud, and business converge.",
      intro:
        "I’m a Mexican Computer Systems Engineer and software developer. I enjoy understanding how an operation works, spotting where time or data gets lost, and building reliable software that makes teams faster.",
      body: [
        "Across my career I moved from building web applications to designing integrations, data validations, and automations that sustain real ecommerce, CRM, logistics, and billing operations. Taking on technology management taught me that every technical choice directly shapes the daily work of the people relying on it.",
        "Today I keep deepening my work in backend, cloud architecture (GCP and AWS), and applied AI — looking to join results-driven product teams where engineering creates tangible operational impact.",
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
      title: "If your team needs an engineer who connects technology to operational outcomes, let’s talk.",
      copy: "Available remotely from Mexico for product teams across B2B SaaS, fintech, ecommerce, logistics, or retail.",
      primary: "Message on LinkedIn",
      linkedin: "LinkedIn",
    },
    footer: {
      tagline: "Software Engineer · Backend · Integrations · Automation · Applied AI",
      localTimeLabel: "Mexico",
      sound: "Sound",
      replayIntro: "Intro",
    },
  },
} satisfies Record<Language, unknown>;

export const impactMetrics = {
  es: [
    { value: "4–5", label: "Flujos críticos sostenidos aprox.", context: "Integraciones empresariales" },
    { value: "~8–10 h", label: "Trabajo manual reducido / sem", context: "Automatización operativa" },
    { value: "10+", label: "Endpoints REST y webhooks", context: "Sincronización de sistemas" },
    { value: "~18–25%", label: "Contribución a menor costo cloud", context: "Eficiencia serverless" },
  ],
  en: [
    { value: "4–5", label: "Approx. critical workflows sustained", context: "Business integrations" },
    { value: "~8–10 hrs", label: "Approx. manual work saved / wk", context: "Operational automation" },
    { value: "10+", label: "REST API endpoints & webhooks", context: "System synchronization" },
    { value: "~18–25%", label: "Contributed to lower cloud costs", context: "Serverless efficiency" },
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

export const coreStack = [
  "Node.js",
  "TypeScript",
  "REST APIs",
  "Webhooks",
  "PostgreSQL",
  "Google Cloud",
  "AWS",
  "Zapier",
] as const;

export const careerGroups = {
  es: [
    {
      company: "Alxedo",
      period: "sept. 2021 — ago. 2026",
      context: "Operación ecommerce real: cuando falla una integración entre Shopify, CRM y logística, el equipo lo resiente el mismo día.",
      roles: [
        {
          role: "IT Manager",
          period: "ene. 2025 — ago. 2026",
          highlights: [
            "Diseñé e implementé integraciones entre Shopify, CRM, logística y facturación mediante APIs, Cloud Functions y Zapier.",
            "Apoyé aproximadamente 4–5 flujos críticos de operación; estas automatizaciones redujeron aproximadamente 8–10 horas semanales de trabajo manual.",
            "Construí servicios cloud y scripts para validar pedidos y clientes antes de que las inconsistencias afectaran la operación.",
            "Colaboré con Operaciones y Servicio al Cliente para definir reglas de negocio, métricas y controles transaccionales.",
          ],
        },
        {
          role: "Software Engineer",
          period: "mar. 2022 — ene. 2025",
          highlights: [
            "Diseñé e integré más de 10 endpoints clave mediante APIs REST y webhooks entre Shopify, CRM y servicios internos.",
            "Construí servicios serverless y automatizaciones para procesamiento de eventos y validación de datos.",
            "Contribuí a una reducción aproximada de 18–25% en costos de infraestructura cloud.",
            "Desarrollé herramientas y reportes para seguimiento de pedidos, clientes y suscripciones.",
          ],
        },
        {
          role: "Software Developer Intern",
          period: "sept. 2021 — feb. 2022",
          highlights: [
            "Colaboré en el desarrollo de software y tareas relacionadas con APIs para necesidades internas del negocio.",
          ],
        },
      ],
    },
    {
      company: "Freelance",
      period: "ene. 2021 — dic. 2021",
      context: "Soluciones web a medida para clientes independientes, traduciendo requerimientos abiertos en entregas funcionales.",
      roles: [
        {
          role: "Web Developer",
          period: "ene. 2021 — dic. 2021",
          highlights: [
            "Desarrollé proyectos web para clientes independientes, integrando APIs externas y mejoras funcionales.",
          ],
        },
      ],
    },
    {
      company: "Bemira MX",
      period: "ene. 2019 — dic. 2019",
      context: "Mis primeros sistemas en producción: mantener herramientas existentes funcionando mientras evolucionan las necesidades del usuario.",
      roles: [
        {
          role: "Full Stack Developer",
          period: "jul. 2019 — dic. 2019",
          highlights: [
            "Mantuve y evolucioné una aplicación web interna con PHP, JavaScript, HTML y CSS.",
            "Depuré incidencias en producción e implementé nuevas funcionalidades en sprints ágiles.",
          ],
        },
        {
          role: "Software Developer Intern",
          period: "ene. 2019 — jun. 2019",
          highlights: [
            "Participé en una iniciativa interna desarrollando un prototipo móvil funcional con Xamarin, C#, servicios RESTful y PostgreSQL.",
          ],
        },
      ],
    },
  ],
  en: [
    {
      company: "Alxedo",
      period: "Sep. 2021 — Aug. 2026",
      context: "Live ecommerce operations: when a sync between Shopify, CRM, and logistics fails, the team feels it the same day.",
      roles: [
        {
          role: "IT Manager",
          period: "Jan. 2025 — Aug. 2026",
          highlights: [
            "Designed and implemented integrations between Shopify, CRM, logistics, and billing systems using APIs, Cloud Functions, and Zapier.",
            "Supported approximately 4–5 critical operational workflows; these automations reduced approximately 8–10 hours of manual work per week.",
            "Built cloud services and scripts to validate order and customer data before inconsistencies affected operations.",
            "Collaborated with Operations and Customer Service teams to define business rules, metrics, and transaction controls.",
          ],
        },
        {
          role: "Software Engineer",
          period: "Mar. 2022 — Jan. 2025",
          highlights: [
            "Designed and integrated more than 10 key endpoints through REST APIs and webhooks connecting Shopify, CRM, and internal services.",
            "Built serverless services and automations for event processing and data validation.",
            "Contributed to an approximate 18–25% reduction in cloud infrastructure costs.",
            "Developed tools and reports for tracking orders, customers, and subscriptions.",
          ],
        },
        {
          role: "Software Developer Intern",
          period: "Sep. 2021 — Feb. 2022",
          highlights: [
            "Contributed to software and API-related development tasks for internal business needs.",
          ],
        },
      ],
    },
    {
      company: "Freelance",
      period: "Jan. 2021 — Dec. 2021",
      context: "Tailored web solutions for independent clients, translating open-ended needs into working deliveries.",
      roles: [
        {
          role: "Web Developer",
          period: "Jan. 2021 — Dec. 2021",
          highlights: [
            "Delivered web projects for independent clients, integrating external APIs and functional improvements.",
          ],
        },
      ],
    },
    {
      company: "Bemira MX",
      period: "Jan. 2019 — Dec. 2019",
      context: "My first production systems: keeping internal tools dependable while user requirements keep evolving.",
      roles: [
        {
          role: "Full Stack Developer",
          period: "Jul. 2019 — Dec. 2019",
          highlights: [
            "Maintained and evolved an internal web application using PHP, JavaScript, HTML, and CSS.",
            "Debugged production issues and implemented new functionality in agile sprints.",
          ],
        },
        {
          role: "Software Developer Intern",
          period: "Jan. 2019 — Jun. 2019",
          highlights: [
            "Participated in an internal innovation initiative building a functional mobile prototype with Xamarin, C#, RESTful services, and PostgreSQL.",
          ],
        },
      ],
    },
  ],
} satisfies Record<Language, CareerGroup[]>;

export const aiPractice = {
  es: [
    {
      title: "Contratos y esquemas primero",
      description:
        "Defino entradas, salidas y validaciones (Zod / TypeScript) antes de conectar un modelo o automatizar un flujo.",
    },
    {
      title: "Reglas de negocio fuera del prompt",
      description:
        "La IA aporta clasificación, síntesis o asistencia; permisos, idempotencia, estado y persistencia viven en código determinista.",
    },
    {
      title: "Prototipado asistido, revisión directa",
      description:
        "Uso herramientas de IA para iterar más rápido, pero cada decisión de arquitectura, borde de error y prueba pasa por revisión humana.",
    },
    {
      title: "Trazabilidad y handoff controlado",
      description:
        "Logs estructurados, límites explícitos y escalamiento a una persona cuando la confianza baja o el caso requiere criterio operativo.",
    },
  ],
  en: [
    {
      title: "Contracts and schemas first",
      description:
        "I define inputs, outputs, and validations (Zod / TypeScript) before wiring a model or automating a workflow.",
    },
    {
      title: "Business rules outside the prompt",
      description:
        "AI handles classification, synthesis, or assistance; permissions, idempotency, state, and persistence stay in deterministic code.",
    },
    {
      title: "Assisted prototyping, direct review",
      description:
        "I use AI tools to iterate faster, while every architectural decision, failure boundary, and test goes through human review.",
    },
    {
      title: "Traceability and controlled handoff",
      description:
        "Structured logs, explicit boundaries, and human escalation whenever confidence drops or operational judgment is required.",
    },
  ],
} satisfies Record<Language, AiPracticeItem[]>;

export const certifications = {
  es: [
    {
      name: "AWS Certified Cloud Practitioner",
      provider: "AWS",
      year: "2026",
      credentialUrl: "https://www.credly.com/badges/1bf8f49b-fb64-4463-9974-6c7f083bf735/public_url",
    },
    { name: "AWS re/Start", provider: "Bootcamp Institute", year: "2026" },
    {
      name: "AWS Educate Machine Learning Foundations",
      provider: "AWS",
      year: "2025",
      credentialUrl: "https://www.credly.com/badges/1461f780-9439-401f-a258-c064239bafbd/public_url",
    },
    {
      name: "Creación de agentes inteligentes con Google Cloud",
      provider: "Datapath",
      year: "2025",
      credentialUrl: "https://datapath.iacerts.com/verify-certificate/validate/73a4691c-c0fc-49bb-b8d2-5babc66b47f3?channel=qr",
    },
    {
      name: "Introducing Generative AI with AWS",
      provider: "Udacity",
      year: "2025",
      credentialUrl: "https://www.udacity.com/certificate/e/fb70a14a-41c4-11f0-96e9-bbee9a073e71",
    },
    {
      name: "Introduction to Cybersecurity",
      provider: "Cisco",
      year: "2025",
      credentialUrl: "https://www.credly.com/badges/aa2ecd11-b8c8-49ea-8525-d4c00f080db1/public_url",
    },
    {
      name: "Google Cloud Computing Foundations Certificate",
      provider: "Google Cloud",
      year: "2024",
      credentialUrl: "https://www.credly.com/badges/2a15f086-89c8-4cab-87d4-a2bb49bded1e/public_url",
    },
  ],
  en: [
    {
      name: "AWS Certified Cloud Practitioner",
      provider: "AWS",
      year: "2026",
      credentialUrl: "https://www.credly.com/badges/1bf8f49b-fb64-4463-9974-6c7f083bf735/public_url",
    },
    { name: "AWS re/Start", provider: "Bootcamp Institute", year: "2026" },
    {
      name: "AWS Educate Machine Learning Foundations",
      provider: "AWS",
      year: "2025",
      credentialUrl: "https://www.credly.com/badges/1461f780-9439-401f-a258-c064239bafbd/public_url",
    },
    {
      name: "Building Intelligent Agents with Google Cloud",
      provider: "Datapath",
      year: "2025",
      credentialUrl: "https://datapath.iacerts.com/verify-certificate/validate/73a4691c-c0fc-49bb-b8d2-5babc66b47f3?channel=qr",
    },
    {
      name: "Introducing Generative AI with AWS",
      provider: "Udacity",
      year: "2025",
      credentialUrl: "https://www.udacity.com/certificate/e/fb70a14a-41c4-11f0-96e9-bbee9a073e71",
    },
    {
      name: "Introduction to Cybersecurity",
      provider: "Cisco",
      year: "2025",
      credentialUrl: "https://www.credly.com/badges/aa2ecd11-b8c8-49ea-8525-d4c00f080db1/public_url",
    },
    {
      name: "Google Cloud Computing Foundations Certificate",
      provider: "Google Cloud",
      year: "2024",
      credentialUrl: "https://www.credly.com/badges/2a15f086-89c8-4cab-87d4-a2bb49bded1e/public_url",
    },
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
      title: "Recibir un webhook es fácil; diseñar para el fallo es el trabajo real.",
      doText: "Validar firmas, contratos Zod e idempotencia en la frontera antes de persistir o disparar otros sistemas.",
      avoidText: "Confiar en payloads externos sin validar y limpiar datos duplicados o corruptos manualmente después.",
    },
    {
      title: "Antes de escribir código, entiendo qué equipo se detiene si esto falla.",
      doText: "Escuchar a operación, logística y atención a clientes para diseñar controles útiles y métricas visibles.",
      avoidText: "Construir automatizaciones desconectadas del flujo real que resuelven un ticket pero generan otro cuello de botella.",
    },
    {
      title: "La IA acelera; la arquitectura y la firma siguen siendo mías.",
      doText: "Usar IA donde aporta comprensión o velocidad, manteniendo permisos, validaciones y estado en software determinista.",
      avoidText: "Delegar decisiones críticas de negocio al comportamiento impredecible de un prompt.",
    },
    {
      title: "Sistemas que otro ingeniero pueda diagnosticar sin adivinar.",
      doText: "Logs estructurados, correlation IDs y flujos claros que se puedan mantener y evolucionar después de la entrega.",
      avoidText: "Automatizaciones caja negra que nadie se atreve a tocar cuando fallan en producción.",
    },
  ],
  en: [
    {
      title: "Receiving a webhook is easy; designing for failure is the real work.",
      doText: "Verifying signatures, Zod contracts, and idempotency at the boundary before persisting or triggering downstream systems.",
      avoidText: "Trusting unvalidated external payloads and manually cleaning duplicated or corrupted data afterward.",
    },
    {
      title: "Before writing code, I understand which team stalls if it breaks.",
      doText: "Listening to operations, logistics, and customer support to design useful controls and clear operational visibility.",
      avoidText: "Building automations disconnected from the real workflow that close a ticket while creating a new bottleneck.",
    },
    {
      title: "AI speeds up delivery; architecture and final sign-off remain mine.",
      doText: "Using AI where synthesis or velocity helps, while keeping permissions, validations, and state in deterministic code.",
      avoidText: "Delegating critical business decisions to unpredictable prompt outputs.",
    },
    {
      title: "Systems another engineer can diagnose without guessing.",
      doText: "Structured logs, correlation IDs, and clear flows built to be maintained and evolved after handoff.",
      avoidText: "Black-box automations nobody dares to touch when they fail in production.",
    },
  ],
} satisfies Record<Language, EngineeringPrinciple[]>;
