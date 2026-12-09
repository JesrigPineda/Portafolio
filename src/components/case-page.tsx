"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { ProjectFlow } from "@/components/project-flow";
import { getAllProjects, getProjectBySlug, type ProjectSlug } from "../../content/projects";

const labels = {
  es: {
    back: "Volver a proyectos", type: "Tipo", focus: "Enfoque", status: "Estado", scope: "Alcance",
    scopeValue: "Código público · sin despliegue en producción ni clientes",
    statusPublic: "Código público", statusPoc: "PoC pública", demo: "Demo", toc: "Contenido",
    overview: "En contexto",
    problem: "El problema", built: "Qué construí", architecture: "Cómo funciona",
    decisions: "Decisiones técnicas", tradeoff: "Límites del prototipo",
    demonstrates: "Qué demuestra", improvements: "Siguiente iteración", technology: "Tecnología",
    repository: "Ver código en GitHub", development: "Desarrollo asistido por IA para prototipado e implementación; arquitectura y decisiones técnicas revisadas iterativamente.",
    previous: "Proyecto anterior", next: "Siguiente proyecto", all: "Volver a proyectos", prototype: "Prototipo personal",
  },
  en: {
    back: "Back to projects", type: "Type", focus: "Focus", status: "Status", scope: "Scope",
    scopeValue: "Public code · no production deployment or real clients",
    statusPublic: "Public code", statusPoc: "Public PoC", demo: "Demo", toc: "Contents",
    overview: "In context",
    problem: "The problem", built: "What I built", architecture: "How it works",
    decisions: "Technical decisions", tradeoff: "Prototype limits",
    demonstrates: "What it demonstrates", improvements: "Next iteration", technology: "Technology",
    repository: "View code on GitHub", development: "AI-assisted prototyping and implementation; architecture and technical decisions reviewed iteratively.",
    previous: "Previous project", next: "Next project", all: "Back to projects", prototype: "Personal prototype",
  },
} as const;

const sectionIds = [
  "overview",
  "problem",
  "built",
  "architecture",
  "decisions",
  "tradeoff",
  "demonstrates",
  "improvements",
  "technology",
] as const;

export function CasePage({ slug }: { slug: ProjectSlug }) {
  const { language } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("overview");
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
    { id: "overview", num: "01", label: copy.overview },
    { id: "problem", num: "02", label: copy.problem },
    { id: "built", num: "03", label: copy.built },
    { id: "architecture", num: "04", label: copy.architecture },
    { id: "decisions", num: "05", label: copy.decisions },
    { id: "tradeoff", num: "06", label: copy.tradeoff },
    { id: "demonstrates", num: "07", label: copy.demonstrates },
    { id: "improvements", num: "08", label: copy.improvements },
    { id: "technology", num: "09", label: copy.technology },
  ];

  return (
    <main id="content" tabIndex={-1} className={`case-page case-page--${project.visual.caseStudy} content-wrap`}>
      <Link className="case-back" href="/#projects"><span aria-hidden="true">←</span> {copy.back}</Link>

      <article>
        <header className="case-hero">
          <p className="eyebrow">{copy.prototype} <span aria-hidden="true">·</span> {project.category[language]}</p>
          <h1>{project.title}</h1>
          <p className="case-hero-lead">{item.thesis}</p>
          <div className="case-hero-actions">
            <a className="button button-primary" href={project.links.repository} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            {project.links.demo && (
              <a className="button button-secondary" href={project.links.demo} target="_blank" rel="noopener noreferrer">
                {copy.demo} <span aria-hidden="true">↗</span>
              </a>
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
                      <span className="case-toc-index" aria-hidden="true">{entry.num}</span>
                      <span>{entry.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="case-body">
            <section id="overview" className="case-overview" aria-labelledby="case-overview-title">
              <div>
                <p className="eyebrow">01 / {copy.overview}</p>
                <h2 id="case-overview-title">{copy.overview}</h2>
                <p>{item.context}</p>
              </div>
              <dl>
                <div><dt>{copy.type}</dt><dd>{copy.prototype}</dd></div>
                <div><dt>{copy.focus}</dt><dd>{project.category[language]}</dd></div>
                <div><dt>{copy.status}</dt><dd>{project.status === "poc" ? copy.statusPoc : copy.statusPublic}</dd></div>
                <div><dt>{copy.scope}</dt><dd>{copy.scopeValue}</dd></div>
              </dl>
            </section>

            <section id="problem" className="case-section" aria-labelledby="case-problem-title">
              <div className="case-section-heading"><p className="eyebrow">02 / {copy.problem}</p><h2 id="case-problem-title">{copy.problem}</h2></div>
              <p className="case-reading">{item.problem}</p>
            </section>

            <section id="built" className="case-section" aria-labelledby="case-built-title">
              <div className="case-section-heading"><p className="eyebrow">03 / {copy.built}</p><h2 id="case-built-title">{copy.built}</h2></div>
              <ol className="case-built-list">
                {item.built.map((entry, index) => <li key={entry}><span>{String(index + 1).padStart(2, "0")}</span><p>{entry}</p></li>)}
              </ol>
            </section>

            <section id="architecture" className="case-architecture" aria-labelledby="case-architecture-title">
              <div className="case-section-heading"><p className="eyebrow">04 / {copy.architecture}</p><h2 id="case-architecture-title">{copy.architecture}</h2></div>
              <ProjectFlow kind={project.visual.caseStudy} steps={item.flow} label={copy.architecture} />
            </section>

            <section id="decisions" className="case-section" aria-labelledby="case-decisions-title">
              <div className="case-section-heading"><p className="eyebrow">05 / {copy.decisions}</p><h2 id="case-decisions-title">{copy.decisions}</h2></div>
              <ol className="case-decision-list">
                {item.decisions.map((decision, index) => <li key={decision.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{decision.title}</h3><p>{decision.detail}</p></li>)}
              </ol>
            </section>

            <section id="tradeoff" className="case-section" aria-labelledby="case-tradeoff-title">
              <div className="case-section-heading"><p className="eyebrow">06 / {copy.tradeoff}</p><h2 id="case-tradeoff-title">{copy.tradeoff}</h2></div>
              <p className="case-reading">{item.tradeoff}</p>
            </section>

            <section id="demonstrates" className="case-section" aria-labelledby="case-demonstrates-title">
              <div className="case-section-heading"><p className="eyebrow">07 / {copy.demonstrates}</p><h2 id="case-demonstrates-title">{copy.demonstrates}</h2></div>
              <ul className="case-plain-list">{item.demonstrates.map((entry) => <li key={entry}>{entry}</li>)}</ul>
            </section>

            <section id="improvements" className="case-section" aria-labelledby="case-improvements-title">
              <div className="case-section-heading"><p className="eyebrow">08 / {copy.improvements}</p><h2 id="case-improvements-title">{copy.improvements}</h2></div>
              <ul className="case-plain-list">{item.improvements.map((entry) => <li key={entry}>{entry}</li>)}</ul>
            </section>

            <section id="technology" className="case-section case-technology" aria-labelledby="case-technology-title">
              <div className="case-section-heading"><p className="eyebrow">09 / {copy.technology}</p><h2 id="case-technology-title">{copy.technology}</h2></div>
              <p className="case-reading">{project.technologies.join(" · ")}</p>
            </section>
          </div>
        </div>

        <footer className="case-end">
          <p className="case-development-note">{copy.development}</p>
          <a className="case-repository-link" href={project.links.repository} target="_blank" rel="noopener noreferrer">{copy.repository} <span aria-hidden="true">↗</span></a>
          <nav className="case-pagination" aria-label={language === "es" ? "Navegación entre proyectos" : "Project navigation"}>
            {previous ? <Link href={`/projects/${previous.slug}`}><span>{copy.previous}</span><strong>← {previous.title}</strong></Link> : <span />}
            <Link href="/#projects" className="case-pagination-all"><span aria-hidden="true">←</span> {copy.all}</Link>
            {next ? <Link href={`/projects/${next.slug}`}><span>{copy.next}</span><strong>{next.title} →</strong></Link> : <span />}
          </nav>
        </footer>
      </article>
    </main>
  );
}
