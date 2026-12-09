import type { Language } from "@/data/site";

export type EcosystemNode = {
  id: string;
  label: string;
  kind: "source" | "core" | "target";
  summary: string;
  practices: string[];
};

export type FailureScenario = {
  id: string;
  tabLabel: string;
  title: string;
  projectTitle: string;
  projectSlug: "commerce-ops" | "health-monitor" | "origina-lead-agent";
  steps: { label: string; highlight?: boolean }[];
  log: string;
  decision: string;
  note: string;
};

export type FitOption = {
  id: string;
  tabLabel: string;
  headline: string;
  pain: string;
  evidence: string;
  firstTwoWeeks: string[];
  projectSlug: "commerce-ops" | "health-monitor" | "origina-lead-agent";
  projectLabel: string;
};

export type EngineeringPrinciple = {
  title: string;
  doText: string;
  avoidText: string;
};

export const interactiveContent = {
  es: {
    brief: {
      eyebrow: "Resumen ejecutivo · 30s",
      title: "Jesrig Pineda",
      subtitle: "Software Engineer | Integrations, Automation & Applied AI",
      availability: "Disponible remoto desde México · Roles de Backend, Integraciones, Automatización e IA aplicada",
      summary:
        "Ingeniero en Sistemas con trayectoria en Alxedo (2021–2026) construyendo integraciones empresariales, servicios serverless y automatizaciones operativas en ecommerce, incorporando IA aplicada con control determinista.",
      metricsTitle: "Impacto verificado (Alxedo)",
      focusTitle: "Dónde aporto valor inmediato",
      focusItems: [
        "Conectar Shopify, CRM, logística y facturación mediante APIs REST, webhooks y servicios cloud.",
        "Eliminar trabajo manual repetitivo con validación previa, idempotencia y trazabilidad.",
        "Integrar agentes de IA con herramientas controladas sin delegar reglas de negocio al modelo.",
      ],
      stackTitle: "Stack principal y acreditaciones",
      stackSummary: "Node.js · TypeScript · Express · REST/Webhooks · Google Cloud · Firebase · AWS (Cloud Practitioner) · PostgreSQL · Zapier",
      ctaLinkedin: "Escribir en LinkedIn",
      ctaGithub: "Ver GitHub",
      close: "Cerrar resumen",
    },
    ecosystem: {
      eyebrow: "Ecosistema conectado",
      title: "Cómo conecto sistemas que normalmente operan aislados.",
      description: "Selecciona cualquier nodo para ver qué contratos, validaciones o controles implemento en ese punto.",
      hint: "Haz clic o enfoca un nodo para inspeccionar su rol.",
      nodes: [
        {
          id: "shopify",
          label: "Shopify / Ecommerce",
          kind: "source",
          summary: "Eventos de pedidos, clientes y suscripciones que disparan procesos operativos críticos.",
          practices: ["Verificación de firma HMAC sobre el cuerpo original", "Normalización de payloads externos a contratos internos"],
        },
        {
          id: "apis",
          label: "APIs REST & Webhooks",
          kind: "core",
          summary: "Capa de entrada y orquestación donde se validan contratos, duplicados y reglas antes de escribir.",
          practices: ["Validación estricta de esquemas (Zod)", "Control de idempotencia y códigos de respuesta claros"],
        },
        {
          id: "cloud",
          label: "Cloud (GCP / AWS)",
          kind: "core",
          summary: "Ejecución serverless, jobs programados, observabilidad y persistencia escalable (Cloud Functions, Firebase, AWS).",
          practices: ["Logs estructurados y correlation IDs", "Optimización de costos e infraestructura serverless"],
        },
        {
          id: "crm",
          label: "CRM & Ventas",
          kind: "target",
          summary: "Sincronización de clientes, notas y estados comerciales sin captura manual repetitiva.",
          practices: ["Consistencia entre órdenes y fichas de cliente", "Trazabilidad de actualizaciones y seguimiento"],
        },
        {
          id: "ops",
          label: "Logística & Facturación",
          kind: "target",
          summary: "Validación previa de datos de envío y facturación antes de que las inconsistencias frenen la operación.",
          practices: ["Detección temprana de datos incompletos", "Reportes operativos de pedidos y envíos"],
        },
        {
          id: "ai",
          label: "IA Aplicada & Agentes",
          kind: "target",
          summary: "Automatización inteligente con tool calling y memoria persistente bajo reglas deterministas en código.",
          practices: ["Herramientas acotadas con validación de entrada", "Solicitud explícita de handoff humano en acciones sensibles"],
        },
      ] satisfies EcosystemNode[],
    },
    simulator: {
      eyebrow: "En acción · Criterio técnico",
      title: "Cómo responde el software cuando algo sale mal.",
      description: "Escenarios reales basados en mis prototipos públicos. Selecciona un caso para inspeccionar el flujo, el registro y la decisión de ingeniería.",
      logLabel: "Registro estructurado (simulación)",
      decisionLabel: "Decisión de ingeniería",
      viewCase: "Explorar caso completo",
      scenarios: [
        {
          id: "duplicate-webhook",
          tabLabel: "Webhook duplicado",
          title: "Shopify reenvía el mismo evento de orden dos veces",
          projectTitle: "Commerce Ops Webhook Bridge",
          projectSlug: "commerce-ops",
          steps: [
            { label: "Webhook Shopify" },
            { label: "HMAC OK" },
            { label: "Zod + SalesOrder" },
            { label: "Idempotency Hit", highlight: true },
            { label: "200 · Sin duplicar" },
          ],
          log: `{\n  "event": "orders/create",\n  "hmacVerified": true,\n  "idempotencyKey": "shopify:evt_94821",\n  "status": "duplicate_ignored",\n  "orderCreated": false\n}`,
          decision:
            "Verificar la firma sobre el cuerpo crudo primero y consultar la clave de idempotencia antes de persistir evita órdenes duplicadas cuando el emisor reintenta.",
          note: "Escenario ilustrativo basado en la lógica implementada en el prototipo Commerce Ops Webhook Bridge.",
        },
        {
          id: "silent-failure",
          tabLabel: "Fallo silencioso",
          title: "Un endpoint operativo responde con timeout sin alertar al equipo",
          projectTitle: "Serverless Ops Health Monitor",
          projectSlug: "health-monitor",
          steps: [
            { label: "Cloud Scheduler" },
            { label: "HTTP Timeout" },
            { label: "Clasificación", highlight: true },
            { label: "Incidente + ID" },
            { label: "Firestore + Log" },
          ],
          log: `{\n  "target": "billing-sync-endpoint",\n  "result": "timeout",\n  "correlationId": "chk_2026_7f3a",\n  "incidentCreated": true,\n  "followUpTriggered": true\n}`,
          decision:
            "Separar cada comprobación de los incidentes relevantes y propagar un correlation ID permite rastrear qué falló sin perder el historial de ejecuciones.",
          note: "Escenario ilustrativo basado en la lógica implementada en el prototipo Serverless Ops Health Monitor.",
        },
        {
          id: "ai-handoff",
          tabLabel: "Handoff en IA",
          title: "Un lead solicita una acción sensible durante una conversación",
          projectTitle: "Origina Lead Agent",
          projectSlug: "origina-lead-agent",
          steps: [
            { label: "Mensaje Lead" },
            { label: "Orquestador" },
            { label: "Regla en código", highlight: true },
            { label: "Tool: Handoff" },
            { label: "SQLite Trace" },
          ],
          log: `{\n  "leadId": "lead_mock_042",\n  "intent": "sensitive_request",\n  "policyDecision": "require_human_review",\n  "handoffRequested": true,\n  "directExecution": false\n}`,
          decision:
            "Mantener las reglas de negocio y el estado fuera del modelo garantiza que el agente solo registre una solicitud de transferencia humana en lugar de ejecutar cambios sin control.",
          note: "Escenario ilustrativo basado en el prototipo Origina Lead Agent (canales y CRM simulados).",
        },
      ] satisfies FailureScenario[],
    },
    fit: {
      eyebrow: "Para CTOs y startups",
      title: "¿Qué necesitas resolver hoy?",
      description: "Selecciona el reto más cercano a tu equipo para ver cómo lo abordo y qué evidencia real tengo.",
      painLabel: "El problema típico",
      evidenceLabel: "Evidencia verificable",
      weeksLabel: "Primeras 2 semanas en tu equipo",
      caseLink: "Ver prototipo relacionado",
      options: [
        {
          id: "connect",
          tabLabel: "Conectar sistemas",
          headline: "Integraciones confiables entre ecommerce, CRM, logística y facturación",
          pain: "Herramientas desconectadas que generan pedidos duplicados, datos inconsistentes y fallos que solo se descubren cuando un cliente reclama.",
          evidence:
            "En Alxedo diseñé e integré 10+ endpoints REST y webhooks conectando Shopify, CRM, logística y facturación, apoyando aproximadamente 4–5 flujos críticos.",
          firstTwoWeeks: [
            "Mapear fuentes de verdad, contratos de payload y puntos donde hoy fallan los datos.",
            "Asegurar verificación de webhooks, validación de esquemas e idempotencia en los flujos prioritarios.",
            "Dejar logs estructurados y trazabilidad clara para que cualquier miembro del equipo pueda diagnosticar.",
          ],
          projectSlug: "commerce-ops",
          projectLabel: "Commerce Ops Webhook Bridge",
        },
        {
          id: "automate",
          tabLabel: "Automatizar operación",
          headline: "Menos trabajo manual repetitivo y mejor control de costos cloud",
          pain: "Equipos operativos copiando datos entre hojas de cálculo y plataformas, o servicios cloud creciendo sin visibilidad ni alertas.",
          evidence:
            "Automatizaciones implementadas en Alxedo redujeron aproximadamente 8–10 horas semanales de trabajo manual y contribuyeron a una reducción aproximada de 18–25% en costos cloud.",
          firstTwoWeeks: [
            "Identificar con Operaciones los 2–3 procesos manuales de mayor fricción y error.",
            "Construir validaciones automáticas y funciones serverless ligeras (GCP / Firebase / AWS / Zapier).",
            "Medir tiempo ahorrado y estabilidad antes de expandir el alcance.",
          ],
          projectSlug: "health-monitor",
          projectLabel: "Serverless Ops Health Monitor",
        },
        {
          id: "ai",
          tabLabel: "IA aplicada con control",
          headline: "Agentes y automatización inteligente sin perder el control del negocio",
          pain: "Prototipos de IA vistosos que fallan en producción porque delegan reglas críticas al prompt y carecen de trazabilidad o supervisión humana.",
          evidence:
            "Formación práctica en agentes con Google Cloud y AWS, respaldada por el prototipo Origina Lead Agent con herramientas controladas, memoria en SQLite y solicitud de handoff humano.",
          firstTwoWeeks: [
            "Definir qué partes del flujo realmente necesitan un LLM y cuáles deben seguir siendo código determinista.",
            "Diseñar herramientas con contratos validados, memoria persistente y trazas por turno.",
            "Establecer límites claros y puntos de aprobación humana antes de conectar sistemas críticos.",
          ],
          projectSlug: "origina-lead-agent",
          projectLabel: "Origina Lead Agent",
        },
      ] satisfies FitOption[],
    },
    principles: {
      eyebrow: "Criterio de ingeniería",
      title: "Cómo tomo decisiones técnicas (y qué evito).",
      doLabel: "Priorizo",
      avoidLabel: "Evito",
      items: [
        {
          title: "Contratos antes que parches",
          doText: "Validar firmas, esquemas y tipos en la frontera antes de tocar la base de datos o disparar procesos.",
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
      ] satisfies EngineeringPrinciple[],
    },
  },
  en: {
    brief: {
      eyebrow: "Executive brief · 30s",
      title: "Jesrig Pineda",
      subtitle: "Software Engineer | Integrations, Automation & Applied AI",
      availability: "Available remotely from Mexico · Backend, Integrations, Automation & Applied AI roles",
      summary:
        "Computer Systems Engineer with experience at Alxedo (2021–2026) building business integrations, serverless services, and operational automations in ecommerce, incorporating applied AI with deterministic control.",
      metricsTitle: "Verified impact (Alxedo)",
      focusTitle: "Where I add immediate value",
      focusItems: [
        "Connecting Shopify, CRM, logistics, and billing through REST APIs, webhooks, and cloud services.",
        "Removing repetitive manual work with pre-operation validation, idempotency, and traceability.",
        "Integrating AI agents with controlled tools without delegating business rules to the model.",
      ],
      stackTitle: "Core stack & credentials",
      stackSummary: "Node.js · TypeScript · Express · REST/Webhooks · Google Cloud · Firebase · AWS (Cloud Practitioner) · PostgreSQL · Zapier",
      ctaLinkedin: "Message on LinkedIn",
      ctaGithub: "View GitHub",
      close: "Close brief",
    },
    ecosystem: {
      eyebrow: "Connected ecosystem",
      title: "How I connect systems that usually operate in silos.",
      description: "Select any node to see the contracts, validations, or controls I build at that boundary.",
      hint: "Click or focus a node to inspect its role.",
      nodes: [
        {
          id: "shopify",
          label: "Shopify / Ecommerce",
          kind: "source",
          summary: "Order, customer, and subscription events that trigger downstream operational workflows.",
          practices: ["HMAC signature verification on raw payloads", "Mapping external payloads into internal contracts"],
        },
        {
          id: "apis",
          label: "REST APIs & Webhooks",
          kind: "core",
          summary: "Ingestion and orchestration layer where contracts, duplicates, and business rules are enforced.",
          practices: ["Strict schema validation (Zod)", "Idempotency controls and explicit HTTP semantics"],
        },
        {
          id: "cloud",
          label: "Cloud (GCP / AWS)",
          kind: "core",
          summary: "Serverless execution, scheduled jobs, observability, and scalable storage (Cloud Functions, Firebase, AWS).",
          practices: ["Structured logs and correlation IDs", "Serverless cost and runtime optimization"],
        },
        {
          id: "crm",
          label: "CRM & Sales",
          kind: "target",
          summary: "Synchronizing customers, notes, and commercial state without repetitive manual entry.",
          practices: ["Order-to-customer record consistency", "Traceable updates and follow-up state"],
        },
        {
          id: "ops",
          label: "Logistics & Billing",
          kind: "target",
          summary: "Validating shipping and billing data before inconsistencies disrupt daily operations.",
          practices: ["Early detection of incomplete order data", "Operational reporting across shipments and sales"],
        },
        {
          id: "ai",
          label: "Applied AI & Agents",
          kind: "target",
          summary: "Intelligent automation with tool calling and persistent memory under deterministic code rules.",
          practices: ["Scoped tools with validated inputs", "Explicit human handoff requests for sensitive actions"],
        },
      ] satisfies EcosystemNode[],
    },
    simulator: {
      eyebrow: "In action · Engineering judgment",
      title: "How the software responds when things go wrong.",
      description: "Real scenarios grounded in my public prototypes. Pick a case to inspect the flow, structured log, and engineering decision.",
      logLabel: "Structured log (simulation)",
      decisionLabel: "Engineering decision",
      viewCase: "Explore full case study",
      scenarios: [
        {
          id: "duplicate-webhook",
          tabLabel: "Duplicate webhook",
          title: "Shopify retries and delivers the same order event twice",
          projectTitle: "Commerce Ops Webhook Bridge",
          projectSlug: "commerce-ops",
          steps: [
            { label: "Shopify Webhook" },
            { label: "HMAC OK" },
            { label: "Zod + SalesOrder" },
            { label: "Idempotency Hit", highlight: true },
            { label: "200 · No duplicate" },
          ],
          log: `{\n  "event": "orders/create",\n  "hmacVerified": true,\n  "idempotencyKey": "shopify:evt_94821",\n  "status": "duplicate_ignored",\n  "orderCreated": false\n}`,
          decision:
            "Verifying the signature against the raw body first and checking the idempotency key before persistence prevents duplicate orders during upstream retries.",
          note: "Illustrative scenario grounded in the logic implemented in the Commerce Ops Webhook Bridge prototype.",
        },
        {
          id: "silent-failure",
          tabLabel: "Silent failure",
          title: "A critical endpoint times out without alerting the team",
          projectTitle: "Serverless Ops Health Monitor",
          projectSlug: "health-monitor",
          steps: [
            { label: "Cloud Scheduler" },
            { label: "HTTP Timeout" },
            { label: "Classification", highlight: true },
            { label: "Incident + ID" },
            { label: "Firestore + Log" },
          ],
          log: `{\n  "target": "billing-sync-endpoint",\n  "result": "timeout",\n  "correlationId": "chk_2026_7f3a",\n  "incidentCreated": true,\n  "followUpTriggered": true\n}`,
          decision:
            "Separating raw checks from relevant incidents and propagating a correlation ID lets engineers trace failures without losing execution history.",
          note: "Illustrative scenario grounded in the logic implemented in the Serverless Ops Health Monitor prototype.",
        },
        {
          id: "ai-handoff",
          tabLabel: "AI handoff",
          title: "A lead asks for a sensitive action during a conversation",
          projectTitle: "Origina Lead Agent",
          projectSlug: "origina-lead-agent",
          steps: [
            { label: "Lead Message" },
            { label: "Orchestrator" },
            { label: "Code Policy", highlight: true },
            { label: "Tool: Handoff" },
            { label: "SQLite Trace" },
          ],
          log: `{\n  "leadId": "lead_mock_042",\n  "intent": "sensitive_request",\n  "policyDecision": "require_human_review",\n  "handoffRequested": true,\n  "directExecution": false\n}`,
          decision:
            "Keeping business rules and state outside the model ensures the agent only records a human handoff request instead of executing uncontrolled actions.",
          note: "Illustrative scenario grounded in the Origina Lead Agent prototype (simulated channels and CRM).",
        },
      ] satisfies FailureScenario[],
    },
    fit: {
      eyebrow: "For CTOs & startups",
      title: "What do you need to solve today?",
      description: "Pick the challenge closest to your team to see how I approach it and the real evidence behind it.",
      painLabel: "Typical bottleneck",
      evidenceLabel: "Verified evidence",
      weeksLabel: "First 2 weeks on your team",
      caseLink: "View related prototype",
      options: [
        {
          id: "connect",
          tabLabel: "Connect systems",
          headline: "Reliable integrations across ecommerce, CRM, logistics, and billing",
          pain: "Disconnected tools that cause duplicate orders, inconsistent records, and silent sync failures discovered only when a customer complains.",
          evidence:
            "At Alxedo I designed and integrated 10+ REST endpoints and webhooks connecting Shopify, CRM, logistics, and billing, supporting approximately 4–5 critical workflows.",
          firstTwoWeeks: [
            "Map sources of truth, payload contracts, and where data currently breaks.",
            "Enforce webhook verification, schema validation, and idempotency on top-priority flows.",
            "Leave structured logs and traceability so any engineer can diagnose issues quickly.",
          ],
          projectSlug: "commerce-ops",
          projectLabel: "Commerce Ops Webhook Bridge",
        },
        {
          id: "automate",
          tabLabel: "Automate operations",
          headline: "Less repetitive manual work and tighter cloud cost control",
          pain: "Ops teams copying data across spreadsheets and tools, or cloud services growing without visibility or clear ownership.",
          evidence:
            "Automations implemented at Alxedo reduced approximately 8–10 hours of manual work per week and contributed to an approximate 18–25% reduction in cloud infrastructure costs.",
          firstTwoWeeks: [
            "Identify with Operations the 2–3 highest-friction manual workflows.",
            "Build pre-operation data validations and lean serverless functions (GCP / Firebase / AWS / Zapier).",
            "Measure time saved and reliability before expanding scope.",
          ],
          projectSlug: "health-monitor",
          projectLabel: "Serverless Ops Health Monitor",
        },
        {
          id: "ai",
          tabLabel: "Controlled Applied AI",
          headline: "Agents and intelligent automation without losing business control",
          pain: "Flashy AI demos that break in production because critical rules live inside prompts with no traceability or human oversight.",
          evidence:
            "Hands-on agent training on Google Cloud and AWS, backed by the Origina Lead Agent prototype featuring scoped tools, SQLite memory, and human handoff requests.",
          firstTwoWeeks: [
            "Separate what truly benefits from an LLM from what must remain deterministic code.",
            "Design validated tool contracts, persistent state, and per-turn traces.",
            "Define strict boundaries and human approval checkpoints before touching critical systems.",
          ],
          projectSlug: "origina-lead-agent",
          projectLabel: "Origina Lead Agent",
        },
      ] satisfies FitOption[],
    },
    principles: {
      eyebrow: "Engineering judgment",
      title: "How I make technical decisions (and what I avoid).",
      doLabel: "I prioritize",
      avoidLabel: "I avoid",
      items: [
        {
          title: "Contracts before patches",
          doText: "Verifying signatures, schemas, and types at the boundary before touching storage or downstream flows.",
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
      ] satisfies EngineeringPrinciple[],
    },
  },
} as const satisfies Record<Language, unknown>;
