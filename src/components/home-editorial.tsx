"use client";

import Link from "next/link";
import { experience, impactMetrics, links, siteContent } from "@/data/site";
import { getFeaturedProjects } from "../../content/projects";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal, Magnetic } from "@/components/motion-primitives";
import { ProjectVisual } from "@/components/project-visual";

export function HomeEditorial() {
  const { language } = useLanguage();
  const copy = siteContent[language];
  const featured = getFeaturedProjects();
  const alxedoRoles = experience[language].slice(0, 3);

  return (
    <>
      {/* 1. Hero editorial minimalista basado en identidad */}
      <section id="home" className="editorial-hero" aria-labelledby="hero-title">
        <EditorialReveal>
          <p className="hero-availability">
            <span className="availability-dot" aria-hidden="true" />
            {copy.hero.location}
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.06}>
          <h1 id="hero-title" className="hero-monument">
            {copy.hero.name}
          </h1>
        </EditorialReveal>

        <EditorialReveal delay={0.14}>
          <div className="hero-meta-bar">
            <div className="hero-identity-col">
              <p className="hero-role-title">{copy.hero.roleTitle}</p>
              <p className="hero-specialties">{copy.hero.specialties}</p>
            </div>

            <div className="hero-bio-col">
              <p className="hero-copy">{copy.hero.subheadline}</p>
              <div className="hero-actions">
                <Magnetic>
                  <Link href="/projects" className="button button-primary">
                    {copy.hero.projectsCta} <span aria-hidden="true">→</span>
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link href="/contact" className="button button-secondary">
                    {copy.hero.contactCta}
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </section>

      {/* 2. Narrativa breve + tira de impacto verificado */}
      <section className="editorial-band" aria-labelledby="narrative-title">
        <EditorialReveal className="asymmetric-grid">
          <p className="eyebrow">{copy.narrative.eyebrow}</p>
          <div className="narrative-body">
            <h2 id="narrative-title" className="editorial-h2">
              {copy.narrative.title}
            </h2>
            {copy.narrative.paragraphs.map((paragraph) => (
              <p key={paragraph} className="editorial-prose">
                {paragraph}
              </p>
            ))}
            <Link href="/about" className="editorial-inline-link">
              {copy.narrative.moreAbout} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.08}>
          <dl className="metrics-strip">
            {impactMetrics[language].map((metric, index) => (
              <div key={index} className="metrics-strip-item">
                <dd className="metrics-strip-value">{metric.value}</dd>
                <dt className="metrics-strip-label">{metric.label}</dt>
                <dd className="metrics-strip-context">{metric.context}</dd>
              </div>
            ))}
          </dl>
        </EditorialReveal>
      </section>

      {/* 3. Proyectos seleccionados (formato editorial amplio) */}
      <section id="projects" className="editorial-band" aria-labelledby="projects-title">
        <EditorialReveal className="editorial-section-top">
          <div>
            <p className="eyebrow">{copy.projects.eyebrow}</p>
            <h2 id="projects-title" className="editorial-h2">
              {copy.projects.title}
            </h2>
            <p className="editorial-sub">{copy.projects.description}</p>
          </div>
          <Link href="/projects" className="editorial-inline-link">
            {copy.projects.allProjects} <span aria-hidden="true">→</span>
          </Link>
        </EditorialReveal>

        <div className="editorial-project-list">
          {featured.map((project, index) => {
            const homeVisual = project.visual.home;
            if (!homeVisual) return null;
            return (
              <EditorialReveal key={project.slug} delay={index * 0.05}>
                <article className="editorial-project-row" aria-labelledby={`home-project-${project.slug}`}>
                  <Link href={`/projects/${project.slug}`} className="editorial-project-visual-link">
                    <ProjectVisual
                      kind={homeVisual.kind}
                      labels={homeVisual.labels[language]}
                      description={homeVisual.description[language]}
                      indexLabel={String(index + 1).padStart(2, "0")}
                      slug={project.slug}
                    />
                  </Link>

                  <div className="editorial-project-meta">
                    <p className="editorial-project-kicker">
                      {copy.projects.prototype} <span aria-hidden="true">·</span> {project.category[language]}
                    </p>
                    <h3 id={`home-project-${project.slug}`}>
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="editorial-project-summary">{project.summary[language]}</p>
                    <p className="editorial-project-stack">{project.technologies.slice(0, 4).join(" · ")}</p>
                    <div className="editorial-project-links">
                      <Link href={`/projects/${project.slug}`} className="editorial-inline-link">
                        {copy.projects.viewCase} <span aria-hidden="true">→</span>
                      </Link>
                      <a
                        href={project.links.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-subtle-link"
                        aria-label={`${copy.projects.github} — ${project.title}`}
                      >
                        {copy.projects.github} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </section>

      {/* 4. Trayectoria resumida */}
      <section className="editorial-band" aria-labelledby="experience-home-title">
        <EditorialReveal className="asymmetric-grid">
          <p className="eyebrow">{copy.experienceHome.eyebrow}</p>
          <div className="narrative-body">
            <h2 id="experience-home-title" className="editorial-h2">
              {copy.experienceHome.title}
            </h2>
            <p className="editorial-prose">{copy.experienceHome.summary}</p>

            <ul className="editorial-timeline-compact">
              {alxedoRoles.map((item) => (
                <li key={`${item.company}-${item.role}`}>
                  <span className="timeline-period">{item.period}</span>
                  <div>
                    <strong>{item.role}</strong> · {item.company}
                    <p>{item.homeSummary}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/experience" className="editorial-inline-link">
              {copy.experienceHome.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </EditorialReveal>
      </section>

      {/* 5. Cierre editorial sereno y personal */}
      <section id="contact" className="editorial-band editorial-closing" aria-labelledby="contact-title">
        <EditorialReveal className="asymmetric-grid">
          <p className="eyebrow">{copy.contactHome.eyebrow}</p>
          <div className="narrative-body">
            <h2 id="contact-title" className="editorial-h2">
              {copy.contactHome.title}
            </h2>
            <p className="editorial-prose">{copy.contactHome.copy}</p>
            <div className="hero-actions">
              <Magnetic>
                <Link href="/contact" className="button button-primary">
                  {copy.contactHome.primary} <span aria-hidden="true">→</span>
                </Link>
              </Magnetic>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="button button-secondary">
                {copy.contactHome.linkedin} <span aria-hidden="true">↗</span>
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="editorial-subtle-link">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </EditorialReveal>
      </section>
    </>
  );
}
