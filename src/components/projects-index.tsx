"use client";

import Link from "next/link";
import { links, siteContent } from "@/data/site";
import { getAllProjects } from "../../content/projects";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal } from "@/components/motion-primitives";
import { ProjectVisual } from "@/components/project-visual";

export function ProjectsIndex() {
  const { language } = useLanguage();
  const copy = siteContent[language].projects;
  const projects = getAllProjects();

  return (
    <main id="content" tabIndex={-1} className="page-shell inner-editorial">
      <header className="editorial-page-intro">
        <p className="eyebrow">{copy.indexEyebrow}</p>
        <h1>{copy.indexTitle}</h1>
        <p className="editorial-lead">{copy.indexIntro}</p>
      </header>

      <section className="editorial-band" aria-labelledby="prototypes-heading">
        <p id="prototypes-heading" className="eyebrow">
          {copy.sectionPrototypes}
        </p>

        <div className="editorial-project-list">
          {projects.map((project, index) => {
            const homeVisual = project.visual.home;
            return (
              <EditorialReveal key={project.slug} delay={index * 0.05}>
                <article className="editorial-project-row" aria-labelledby={`index-project-${project.slug}`}>
                  {homeVisual && (
                    <Link href={`/projects/${project.slug}`} className="editorial-project-visual-link">
                      <ProjectVisual
                        kind={homeVisual.kind}
                        labels={homeVisual.labels[language]}
                        description={homeVisual.description[language]}
                        indexLabel={String(index + 1).padStart(2, "0")}
                        slug={project.slug}
                      />
                    </Link>
                  )}

                  <div className="editorial-project-meta">
                    <p className="editorial-project-kicker">
                      {copy.prototype} <span aria-hidden="true">·</span> {project.category[language]}
                    </p>
                    <h2 id={`index-project-${project.slug}`}>
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h2>
                    <p className="editorial-project-summary">{project.summary[language]}</p>
                    <p className="editorial-project-stack">{project.technologies.join(" · ")}</p>
                    <div className="editorial-project-links">
                      <Link href={`/projects/${project.slug}`} className="editorial-inline-link">
                        {copy.viewCase} <span aria-hidden="true">→</span>
                      </Link>
                      <a
                        href={project.links.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-subtle-link"
                        aria-label={`${copy.github} — ${project.title}`}
                      >
                        {copy.github} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>

        <div className="editorial-footer-note">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="editorial-inline-link">
            {copy.githubFooter} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
