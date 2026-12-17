"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { coreStack, impactMetrics, links, siteContent } from "@/data/site";
import { getFeaturedProjects } from "../../content/projects";
import { ArrowRightIcon, ArrowUpRightIcon, SlotArrow } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import {
  EditorialHairline,
  EditorialReveal,
  Magnetic,
  ScrollTimelineRail,
} from "@/components/motion-primitives";
import { ProjectDiagram } from "@/components/project-visual";
import { useSound } from "@/components/sound-provider";

const PREVIEW_OFFSET_X = 28;
const PREVIEW_OFFSET_Y = -96;

export function HomeEditorial() {
  const { language } = useLanguage();
  const { playTap } = useSound();
  const prefersReduced = useReducedMotion();
  const copy = siteContent[language];
  const featured = getFeaturedProjects();

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);
  const springX = useSpring(pointerX, { stiffness: 320, damping: 28, mass: 0.35 });
  const springY = useSpring(pointerY, { stiffness: 320, damping: 28, mass: 0.35 });

  const handleListMouseMove = useCallback(
    (event: React.MouseEvent<HTMLOListElement>) => {
      if (prefersReduced) return;
      const clampedX = Math.min(event.clientX + PREVIEW_OFFSET_X, window.innerWidth - 310);
      const clampedY = Math.max(88, Math.min(event.clientY + PREVIEW_OFFSET_Y, window.innerHeight - 208));
      pointerX.set(clampedX);
      pointerY.set(clampedY);
    },
    [prefersReduced, pointerX, pointerY],
  );

  const handleRowEnter = useCallback(
    (index: number, event: React.MouseEvent<HTMLAnchorElement>) => {
      if (prefersReduced) return;
      const clampedX = Math.min(event.clientX + PREVIEW_OFFSET_X, window.innerWidth - 310);
      const clampedY = Math.max(88, Math.min(event.clientY + PREVIEW_OFFSET_Y, window.innerHeight - 208));
      if (hoveredIndex === null) {
        pointerX.jump(clampedX);
        pointerY.jump(clampedY);
      } else {
        pointerX.set(clampedX);
        pointerY.set(clampedY);
      }
      setHoveredIndex(index);
    },
    [hoveredIndex, prefersReduced, pointerX, pointerY],
  );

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

            <div className="core-stack-strip" aria-label={copy.narrative.coreStackLabel}>
              <span className="core-stack-label">{copy.narrative.coreStackLabel}:</span>
              <ul className="core-stack-list">
                {coreStack.map((tech) => (
                  <li key={tech} className="core-stack-chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/about" className="editorial-inline-link">
              {copy.narrative.moreAbout} <SlotArrow size={15} />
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

      {/* 3. Proyectos seleccionados (lista editorial limpia + preview flotante en desktop) */}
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
            {copy.projects.allProjects} <SlotArrow size={15} />
          </Link>
        </EditorialReveal>

        <ol
          className="home-project-list"
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <EditorialHairline className="home-project-hairline-top" />
          {featured.map((project, index) => (
            <li key={project.slug} className="home-project-item">
              <EditorialReveal delay={index * 0.04}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="home-project-row"
                  onClick={playTap}
                  onMouseEnter={(event) => handleRowEnter(index, event)}
                >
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
                    <SlotArrow size={18} />
                  </span>
                </Link>
              </EditorialReveal>
              <EditorialHairline delay={index * 0.05 + 0.04} />
            </li>
          ))}
        </ol>

        <AnimatePresence>
          {!prefersReduced && hoveredIndex !== null && (
            <m.div
              className="home-project-preview"
              style={{ x: springX, y: springY }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <div
                className="home-project-preview-reel"
                style={{ transform: `translate3d(0, -${hoveredIndex * 100}%, 0)` }}
              >
                {featured.map((project, index) => (
                  <div
                    key={project.slug}
                    className={`home-project-preview-slide editorial-project-frame--${project.slug}`}
                  >
                    <span className="home-project-preview-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="home-project-preview-diagram">
                      {project.visual.home && (
                        <ProjectDiagram
                          kind={project.visual.home.kind}
                          labels={project.visual.home.labels[language]}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </section>

      {/* 4. Evolución profesional (con línea hairline ligada al scroll) */}
      <section className="editorial-band" aria-labelledby="experience-home-title">
        <EditorialReveal className="asymmetric-grid">
          <p className="eyebrow">{copy.experienceHome.eyebrow}</p>
          <div className="narrative-body">
            <h2 id="experience-home-title" className="editorial-h2">
              {copy.experienceHome.title}
            </h2>
            <p className="editorial-prose">{copy.experienceHome.summary}</p>

            <ScrollTimelineRail className="scroll-timeline--compact">
              <ul className="editorial-timeline-compact">
                {copy.experienceHome.stages.map((stage) => (
                  <li key={stage.period}>
                    <span className="timeline-period">{stage.period}</span>
                    <div>
                      <strong>{stage.title}</strong>
                      <p>{stage.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </ScrollTimelineRail>

            <Link href="/experience" className="editorial-inline-link">
              {copy.experienceHome.cta} <SlotArrow size={15} />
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

