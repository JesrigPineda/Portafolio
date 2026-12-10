"use client";

import Link from "next/link";
import { experience, impactMetrics, links, siteContent } from "@/data/site";
import { getFeaturedProjects } from "../../content/projects";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal, Magnetic } from "@/components/motion-primitives";
import { useSound } from "@/components/sound-provider";

export function HomeEditorial() {
  const { language } = useLanguage();
  const { playTap } = useSound();
  const copy = siteContent[language];
  const featured = getFeaturedProjects();
  const alxedoRoles = experience[language].slice(0, 3);

  return (
    <>
      {/* 1. Hero editorial minimalista basado en identidad */}
      <section id="home" className="editorial-hero" aria-labelledby="hero-title">
        <EditorialReveal>
          <p className="eyebrow">{copy.hero.location}</p>
        </EditorialReveal>

        <EditorialReveal delay={0.05}>
          <h1 id="hero-title" className="hero-monument">
            {copy.hero.name}
          </h1>
        </EditorialReveal>

        <EditorialReveal delay={0.12}>
          <div className="hero-meta-bar">
            <div className="hero-identity-col">
              <p className="hero-role-title">{copy.hero.roleTitle}</p>
              <p className="hero-specialties">{copy.hero.specialties}</p>
            </div>

            <div className="hero-bio-col">
              <p className="hero-copy">{copy.hero.subheadline}</p>
              <div className="hero-actions">
                <Magnetic>
                  <Link href="/projects" className="button button-primary" onClick={playTap}>
                    {copy.hero.projectsCta} <ArrowRightIcon width={15} height={15} />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <a href="#contact" className="button button-secondary" onClick={playTap}>
                    {copy.hero.contactCta}
                  </a>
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
              {copy.narrative.moreAbout} <ArrowRightIcon width={15} height={15} />
            </Link>
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.06}>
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

      {/* 3. Proyectos seleccionados (lista editorial limpia — sin duplicar la galería visual de /projects) */}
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
            {copy.projects.allProjects} <ArrowRightIcon width={15} height={15} />
          </Link>
        </EditorialReveal>

        <ol className="home-project-list">
          {featured.map((project, index) => (
            <li key={project.slug}>
              <EditorialReveal delay={index * 0.04}>
                <Link href={`/projects/${project.slug}`} className="home-project-row" onClick={playTap}>
                  <span className="home-project-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="home-project-main">
                    <strong>{project.title}</strong>
                    <span className="home-project-summary">{project.summary[language]}</span>
                  </span>
                  <span className="home-project-tag">
                    {copy.projects.prototype} · {project.category[language]}
                  </span>
                  <span className="home-project-arrow" aria-hidden="true">
                    <ArrowRightIcon width={18} height={18} />
                  </span>
                </Link>
              </EditorialReveal>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Evolución profesional resumida */}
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
              {copy.experienceHome.cta} <ArrowRightIcon width={15} height={15} />
            </Link>
          </div>
        </EditorialReveal>
      </section>

      {/* 5. Cierre editorial sereno y directo */}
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
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                  onClick={playTap}
                >
                  {copy.contactHome.primary} <ArrowUpRightIcon width={15} height={15} />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                  onClick={playTap}
                >
                  GitHub <ArrowUpRightIcon width={15} height={15} />
                </a>
              </Magnetic>
            </div>
          </div>
        </EditorialReveal>
      </section>
    </>
  );
}
