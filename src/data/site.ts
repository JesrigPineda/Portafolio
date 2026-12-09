export type Language = "es" | "en";

export type Experience = {
  role: string;
  company: string;
  period: string;
  homeSummary: string;
  homeHighlights?: string[];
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

export type Capability = {
  title: string;
  description: string;
};

export const links = {
  github: "https://github.com/JesrigPineda",
  linkedin: "https://www.linkedin.com/in/jesrigpineda",
};

export const navItems = {
  es: [
    { label: "Proyectos", href: "#projects" },
    { label: "Experiencia", href: "#experience" },
    { label: "Perfil", href: "#about" },
    { label: "Contacto", href: "#contact" },
  ],
  en: [
    { label: "Work", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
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
    },
    hero: {
      role: "Jesrig Pineda · Software Engineer | Integrations, Automation & Applied AI",
      headline: "Construyo sistemas conectados, automatizados e inteligentes.",
      subheadline:
        "Desarrollo soluciones backend, integraciones y automatizaciones, incorporando IA aplicada para resolver problemas reales de negocio.",
      availability: "Disponible para trabajo remoto desde México",
      projects: "Ver proyectos",
      brief: "Resumen 30s",
      linkedin: "LinkedIn",
    },
    impact: {
      eyebrow: "Impacto profesional",
      title: "Resultados medidos en operación real.",
      description: "Cifras aproximadas de mi trabajo en Alxedo conectando ecommerce, CRM, logística y servicios cloud.",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Software aplicado a problemas reales.",
      description: "Prototipos técnicos públicos que muestran arquitectura, decisiones de ingeniería y límites reales.",
      viewProject: "Ver caso",
      prototype: "Prototipo personal",
      solution: "Mi trabajo",
      architecture: "Arquitectura",
      stack: "Stack",
      impact: "Impacto",
      github: "GitHub",
      demo: "Demo",
      status: {
        public: "Código público",
        poc: "PoC pública",
        completed: "Completado",
      },
    },
    capabilities: {
      eyebrow: "Capacidades",
      title: "Qué problemas puedo resolver.",
      description: "Ingeniería orientada a confiabilidad operativa: del contrato de datos al flujo automatizado.",
    },
    experience: {
      eyebrow: "Experiencia",
      title: "Ingeniería cerca de la operación.",
      description: "Una trayectoria en desarrollo, integraciones y operación tecnológica.",
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Software Engineer enfocado en integraciones, automatización e IA aplicada.",
      copy:
        "Combino desarrollo backend y servicios cloud con conocimiento de procesos operativos en ecommerce. He conectado sistemas mediante APIs y webhooks para hacer los flujos más claros y mantenibles, incorporando IA aplicada donde aporta valor real.",
      stack: "Tecnologías",
      certifications: "Certificaciones y formación",
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Construimos algo que conecte mejor?",
      copy:
        "Disponible para oportunidades remotas desde México en backend, integraciones, automatización e IA aplicada.",
      linkedin: "Hablemos en LinkedIn",
      github: "Ver GitHub",
    },
    footer: "Software Engineer · Integrations · Automation · Applied AI",
  },
  en: {
    header: {
      menu: "Menu",
      close: "Close",
      home: "Go to home",
      skip: "Skip to content",
      themeLight: "Activate light mode",
      themeDark: "Activate dark mode",
    },
    hero: {
      role: "Jesrig Pineda · Software Engineer | Integrations, Automation & Applied AI",
      headline: "I build connected, automated, and intelligent systems.",
      subheadline:
        "I build backend solutions, integrations, and automations, incorporating applied AI to solve real business problems.",
      availability: "Available for remote work from Mexico",
      projects: "View my work",
      brief: "30s Brief",
      linkedin: "LinkedIn",
    },
    impact: {
      eyebrow: "Professional impact",
      title: "Outcomes measured in real operations.",
      description: "Approximate figures from my work at Alxedo connecting ecommerce, CRM, logistics, and cloud services.",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Software applied to real problems.",
      description: "Public technical prototypes showing architecture, engineering decisions, and explicit boundaries.",
      viewProject: "View case study",
      prototype: "Personal prototype",
      solution: "My work",
      architecture: "Architecture",
      stack: "Stack",
      impact: "Impact",
      github: "GitHub",
      demo: "Demo",
      status: {
        public: "Public code",
        poc: "Public PoC",
        completed: "Completed",
      },
    },
    capabilities: {
      eyebrow: "Capabilities",
      title: "Problems I can help solve.",
      description: "Engineering focused on operational reliability: from data contracts to automated workflows.",
    },
    experience: {
      eyebrow: "Experience",
      title: "Engineering close to operations.",
      description: "A trajectory in development, integrations and technology operations.",
    },
    about: {
      eyebrow: "About",
      title: "Software Engineer focused on integrations, automation, and applied AI.",
      copy:
        "I combine backend development and cloud services with an understanding of ecommerce operations. I have connected systems through APIs and webhooks to make workflows clearer and easier to maintain, incorporating applied AI where it adds real value.",
      stack: "Technology",
      certifications: "Certifications & training",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s build something that connects better.",
      copy:
        "Available for remote opportunities from Mexico in backend, integrations, automation, and applied AI.",
      linkedin: "Let’s talk on LinkedIn",
      github: "View GitHub",
    },
    footer: "Software Engineer · Integrations · Automation · Applied AI",
  },
} satisfies Record<Language, unknown>;

export const experience = {
  es: [
    {
      role: "IT Manager",
      company: "Alxedo",
      period: "ene. 2025 — ago. 2026",
      homeSummary: "Integraciones y automatización para ecommerce y operación tecnológica.",
      homeHighlights: [
        "Diseñé e implementé integraciones entre Shopify, CRM, logística y facturación mediante APIs, Cloud Functions y herramientas de automatización.",
        "Apoyé aproximadamente 4–5 flujos críticos de operación; estas automatizaciones redujeron aproximadamente 8–10 horas semanales de trabajo manual.",
      ],
      highlights: [
        "Diseñé e implementé integraciones y automatizaciones entre ecommerce, CRM, logística, facturación y reporting.",
        "Apoyé aproximadamente 4–5 flujos críticos, reduciendo aproximadamente 8–10 horas semanales de trabajo manual.",
        "Construí servicios cloud para validar pedidos y clientes antes de que las inconsistencias afectaran la operación.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Alxedo",
      period: "mar. 2022 — ene. 2025",
      homeSummary: "Backend, integraciones y servicios serverless para sistemas internos.",
      homeHighlights: [
        "Desarrollé e integré 10+ endpoints mediante APIs REST y webhooks.",
        "Las mejoras implementadas contribuyeron a una reducción de aproximadamente 18–25% en costos de infraestructura cloud.",
      ],
      highlights: [
        "Diseñé e integré más de 10 endpoints mediante APIs REST y webhooks.",
        "Construí servicios serverless y herramientas internas para conectar Shopify, CRM y procesos operativos.",
        "Contribuí a reducir aproximadamente 18–25% los costos de infraestructura cloud.",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Alxedo",
      period: "sept. 2021 — feb. 2022",
      homeSummary: "Apoyé tareas de desarrollo de software y APIs para necesidades internas.",
      highlights: [
        "Colaboré en el desarrollo de software y APIs para necesidades internas del negocio.",
      ],
    },
    {
      role: "Web Developer",
      company: "Freelance",
      period: "ene. 2021 — dic. 2021",
      homeSummary: "Desarrollé proyectos web para clientes independientes e integré APIs.",
      highlights: [
        "Entregué proyectos web para clientes e integré servicios externos sobre sistemas existentes.",
      ],
    },
  ],
  en: [
    {
      role: "IT Manager",
      company: "Alxedo",
      period: "Jan. 2025 — Aug. 2026",
      homeSummary: "Integrations and automation for ecommerce and technology operations.",
      homeHighlights: [
        "Designed and implemented integrations between Shopify, CRM, logistics and billing systems using APIs, Cloud Functions and automation tools.",
        "Supported approximately 4–5 critical operational workflows; these automations reduced approximately 8–10 hours of manual work per week.",
      ],
      highlights: [
        "Designed and implemented integrations and automations across ecommerce, CRM, logistics, billing and reporting.",
        "Supported approximately 4–5 critical workflows, reducing approximately 8–10 hours of manual work per week.",
        "Built cloud services that validated orders and customers before inconsistencies affected operations.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Alxedo",
      period: "Mar. 2022 — Jan. 2025",
      homeSummary: "Backend, integrations and serverless services for internal systems.",
      homeHighlights: [
        "Developed and integrated 10+ endpoints using REST APIs and webhooks.",
        "The implemented improvements contributed to a reduction of approximately 18–25% in cloud infrastructure costs.",
      ],
      highlights: [
        "Designed and integrated more than 10 endpoints through REST APIs and webhooks.",
        "Built serverless services and internal tools connecting Shopify, CRM and operational processes.",
        "Contributed to reducing cloud infrastructure costs by approximately 18–25%.",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "Alxedo",
      period: "Sep. 2021 — Feb. 2022",
      homeSummary: "Supported software development and API-related tasks for internal needs.",
      highlights: [
        "Contributed to software and API development for internal business needs.",
      ],
    },
    {
      role: "Web Developer",
      company: "Freelance",
      period: "Jan. 2021 — Dec. 2021",
      homeSummary: "Developed web projects for independent clients and integrated APIs.",
      highlights: [
        "Delivered client web projects and integrated external services into existing systems.",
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

export const impactMetrics = {
  es: [
    { value: "4–5", label: "Flujos críticos apoyados aproximadamente", context: "Alxedo · Integraciones y automatización" },
    { value: "~8–10 h", label: "Trabajo manual reducido por semana", context: "Alxedo · Automatización operativa" },
    { value: "10+", label: "Endpoints REST y webhooks integrados", context: "Alxedo · Software Engineer" },
    { value: "~18–25%", label: "Contribución a menor costo en cloud", context: "Alxedo · Servicios serverless" },
  ],
  en: [
    { value: "4–5", label: "Critical operational workflows supported", context: "Alxedo · Integrations & automation" },
    { value: "~8–10 hrs", label: "Approximate manual work saved per week", context: "Alxedo · Operational automation" },
    { value: "10+", label: "REST API endpoints & webhooks integrated", context: "Alxedo · Software Engineer" },
    { value: "~18–25%", label: "Contributed to lower cloud infrastructure costs", context: "Alxedo · Serverless services" },
  ],
} satisfies Record<Language, ImpactMetric[]>;

export const capabilities = {
  es: [
    {
      title: "Backend y APIs",
      description:
        "Servicios en Node.js y TypeScript con validación de contratos, reglas de negocio claras y persistencia SQL/NoSQL mantenible.",
    },
    {
      title: "Integraciones y Webhooks",
      description:
        "Conexión entre Shopify, CRM, logística y facturación con verificación de firmas, idempotencia y trazabilidad ante fallos.",
    },
    {
      title: "Automatización y Cloud",
      description:
        "Flujos serverless en Google Cloud y Firebase, validación previa de datos y automatización que elimina tareas manuales repetitivas.",
    },
    {
      title: "IA aplicada con criterio",
      description:
        "Prototipos de agentes con tool calling, memoria persistente y solicitud de handoff humano, manteniendo las reglas de negocio fuera del modelo.",
    },
  ],
  en: [
    {
      title: "Backend & APIs",
      description:
        "Node.js and TypeScript services with validated input contracts, clear business rules, and maintainable SQL/NoSQL persistence.",
    },
    {
      title: "Integrations & Webhooks",
      description:
        "Connecting Shopify, CRM, logistics, and billing platforms with signature verification, idempotency, and failure traceability.",
    },
    {
      title: "Automation & Cloud",
      description:
        "Serverless workflows on Google Cloud and Firebase, pre-operation data validation, and automation that removes repetitive manual work.",
    },
    {
      title: "Pragmatic Applied AI",
      description:
        "Agent prototypes with tool calling, persistent memory, and human handoff requests while keeping business rules controlled in code.",
    },
  ],
} satisfies Record<Language, Capability[]>;
