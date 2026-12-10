"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal, Magnetic, ScrollReadingProgress } from "@/components/motion-primitives";
import { ProjectFlow } from "@/components/project-flow";
import { getAllProjects, getProjectBySlug, type ProjectSlug } from "../../content/projects";

const labels = {
  es: {
    back: "Volver a proyectos",
    prototype: "Prototipo personal",
    toc: "Contenido",
    problem: "El problema",
    role: "Mi participación",
    solution: "La solución",
    decisions: "Decisiones de ingeniería",
    outcome: "Resultado y aprendizaje",
    evidence: "Evidencia técnica",
    typeLabel: "Clasificación",
    statusLabel: "Estado",
    scopeLabel: "Alcance real",
    statusPublic: "Código público",
    statusPoc: "PoC pública",
    scopeValue: "Prototipo personal sin despliegue en producción ni clientes reales.",
    roleCopy:
      "Diseñé la arquitectura, los contratos y el flujo técnico completo como prototipo personal inspirado en problemas reales de integración y operación. Desarrollo asistido por IA para prototipado e implementación; decisiones revisadas iterativamente.",
    tradeoffLabel: "Trade-offs y límites actuales",
    demonstratesLabel: "Qué demuestra",
    nextLabel: "Qué mejoraría en la siguiente iteración",
    stackLabel: "Tecnologías y herramientas",
    repository: "Ver código fuente en GitHub",
    demo: "Ver demo",
    previous: "Proyecto anterior",
    next: "Siguiente proyecto",
    all: "Todos los proyectos",
  },
  en: {
    back: "Back to projects",
    prototype: "Personal prototype",
    toc: "Contents",
    problem: "The problem",
    role: "My role",
    solution: "The solution",
    decisions: "Engineering decisions",
    outcome: "Outcome & learnings",
    evidence: "Technical evidence",
    typeLabel: "Classification",
    statusLabel: "Status",
    scopeLabel: "Real scope",
    statusPublic: "Public code",
    statusPoc: "Public PoC",
    scopeValue: "Personal prototype with no production deployment or real clients.",
    roleCopy:
      "Designed the architecture, contracts, and end-to-end technical flow as a personal prototype inspired by real integration and operations problems. AI-assisted prototyping and implementation; technical decisions reviewed iteratively.",
    tradeoffLabel: "Trade-offs & current limits",
    demonstratesLabel: "What it demonstrates",
    nextLabel: "Next iteration improvements",
    stackLabel: "Technologies & tools",
    repository: "View source code on GitHub",
    demo: "View demo",
    previous: "Previous project",
    next: "Next project",
    all: "All projects",
  },
} as const;

const sectionIds = ["problem", "role", "solution", "decisions", "outcome", "evidence"] as const;

export function CasePage({ slug }: { slug: ProjectSlug }) {
  const { language } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("problem");
  const copy = labels[language];
  const projects = getAllProjects();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-18% 0px -65%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [slug]);

  if (!project) return null;
  const item = project.caseStudy[language];
  const position = projects.findIndex((entry) => entry.slug === slug);
  const previous = position > 0 ? projects[position - 1] : null;
  const next = position < projects.length - 1 ? projects[position + 1] : null;

  const tocItems = [
    { id: "problem", num: "01", label: copy.problem },
    { id: "role", num: "02", label: copy.role },
    { id: "solution", num: "03", label: copy.solution },
    { id: "decisions", num: "04", label: copy.decisions },
    { id: "outcome", num: "05", label: copy.outcome },
    { id: "evidence", num: "06", label: copy.evidence },
  ];

  return (
    <main id="content" tabIndex={-1} className={`case-page case-page--${project.visual.caseStudy} page-shell`}>
      <ScrollReadingProgress />
      <Link className="case-back" href="/projects">
        <span aria-hidden="true">←</span> {copy.back}
      </Link>

      <article>
        <header className="case-hero">
          <p className="eyebrow">
            {copy.prototype} <span aria-hidden="true">·</span> {project.category[language]}
          </p>
          <h1>{project.title}</h1>
          <p className="case-hero-lead">{item.thesis}</p>
          <div className="case-hero-actions">
            <Magnetic>
              <a className="button button-primary" href={project.links.repository} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </Magnetic>
            {project.links.demo && (
              <Magnetic>
                <a className="button button-secondary" href={project.links.demo} target="_blank" rel="noopener noreferrer">
                  {copy.demo} <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
            )}
          </div>
          <p className="case-hero-stack">{project.technologies.join(" · ")}</p>
        </header>

        <div className="case-layout">
          <aside className="case-toc" aria-label={copy.toc}>
            <p className="case-toc-heading">{copy.toc}</p>
            <nav>
              <ol>
                {tocItems.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      className={activeSection === entry.id ? "case-toc-link is-active" : "case-toc-link"}
                      aria-current={activeSection === entry.id ? "location" : undefined}
                    >
                      <span className="case-toc-index" aria-hidden="true">
                        {entry.num}
                      </span>
                      <span>{entry.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="case-body">
            {/* 1. El problema */}
            <section id="problem" className="case-section" aria-labelledby="case-problem-title">
              <EditorialReveal>
                <div className="case-section-heading">
                  <p className="eyebrow">01 / {copy.problem}</p>
                  <h2 id="case-problem-title">{copy.problem}</h2>
                </div>
                <p className="case-reading">{item.problem}</p>
                <p className="case-reading case-reading--secondary">{item.context}</p>
              </EditorialReveal>
            </section>

            {/* 2. Mi participación */}
            <section id="role" className="case-section" aria-labelledby="case-role-title">
              <EditorialReveal>
                <div className="case-section-heading">
                  <p className="eyebrow">02 / {copy.role}</p>
                  <h2 id="case-role-title">{copy.role}</h2>
                </div>
                <p className="case-reading">{copy.roleCopy}</p>
                <dl className="case-meta-grid">
                  <div>
                    <dt>{copy.typeLabel}</dt>
                    <dd>{copy.prototype}</dd>
                  </div>
                  <div>
                    <dt>{copy.statusLabel}</dt>
                    <dd>{project.status === "poc" ? copy.statusPoc : copy.statusPublic}</dd>
                  </div>
                  <div>
                    <dt>{copy.scopeLabel}</dt>
                    <dd>{copy.scopeValue}</dd>
                  </div>
                </dl>
              </EditorialReveal>
            </section>

            {/* 3. La solución */}
            <section id="solution" className="case-section" aria-labelledby="case-solution-title">
              <EditorialReveal>
                <div className="case-section-heading">
                  <p className="eyebrow">03 / {copy.solution}</p>
                  <h2 id="case-solution-title">{copy.solution}</h2>
                </div>
                <ol className="case-built-list">
                  {item.built.map((entry, index) => (
                    <li key={entry}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <p>{entry}</p>
                    </li>
                  ))}
                </ol>
                <div className="case-flow-wrap">
                  <ProjectFlow kind={project.visual.caseStudy} steps={item.flow} label={copy.solution} />
                </div>
              </EditorialReveal>
            </section>

            {/* 4. Decisiones de ingeniería */}
            <section id="decisions" className="case-section" aria-labelledby="case-decisions-title">
              <EditorialReveal>
                <div className="case-section-heading">
                  <p className="eyebrow">04 / {copy.decisions}</p>
                  <h2 id="case-decisions-title">{copy.decisions}</h2>
                </div>
                <ol className="case-decision-list">
                  {item.decisions.map((decision, index) => (
                    <li key={decision.title}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <h3>{decision.title}</h3>
                      <p>{decision.detail}</p>
                    </li>
                  ))}
                </ol>
                <div className="case-tradeoff-box">
                  <p className="eyebrow">{copy.tradeoffLabel}</p>
                  <p className="case-reading">{item.tradeoff}</p>
                </div>
              </EditorialReveal>
            </section>

            {/* 5. Resultado y aprendizaje */}
            <section id="outcome" className="case-section" aria-labelledby="case-outcome-title">
              <EditorialReveal>
                <div className="case-section-heading">
                  <p className="eyebrow">05 / {copy.outcome}</p>
                  <h2 id="case-outcome-title">{copy.outcome}</h2>
                </div>
                <div className="case-two-col">
                  <div>
                    <h3 className="case-sub-title">{copy.demonstratesLabel}</h3>
                    <ul className="case-plain-list">
                      {item.demonstrates.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="case-sub-title">{copy.nextLabel}</h3>
                    <ul className="case-plain-list">
                      {item.improvements.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </EditorialReveal>
            </section>

            {/* 6. Evidencia técnica */}
            <section id="evidence" className="case-section case-technology" aria-labelledby="case-evidence-title">
              <EditorialReveal>
                <div className="case-section-heading">
                  <p className="eyebrow">06 / {copy.evidence}</p>
                  <h2 id="case-evidence-title">{copy.evidence}</h2>
                </div>
                <p className="eyebrow">{copy.stackLabel}</p>
                <p className="case-evidence-stack">{project.technologies.join(" · ")}</p>
                <div className="case-evidence-links">
                  <a className="editorial-inline-link" href={project.links.repository} target="_blank" rel="noopener noreferrer">
                    {copy.repository} <span aria-hidden="true">↗</span>
                  </a>
                  {project.links.demo && (
                    <a className="editorial-inline-link" href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      {copy.demo} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </EditorialReveal>
            </section>
          </div>
        </div>

        <footer className="case-end">
          <nav className="case-pagination" aria-label={language === "es" ? "Navegación entre proyectos" : "Project navigation"}>
            {previous ? (
              <Link href={`/projects/${previous.slug}`}>
                <span>{copy.previous}</span>
                <strong>← {previous.title}</strong>
              </Link>
            ) : (
              <span />
            )}
            <Link href="/projects" className="case-pagination-all">
              {copy.all}
            </Link>
            {next ? (
              <Link href={`/projects/${next.slug}`}>
                <span>{copy.next}</span>
                <strong>{next.title} →</strong>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </footer>
      </article>
    </main>
  );
}
