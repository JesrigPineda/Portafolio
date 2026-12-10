"use client";

import Link from "next/link";
import { certifications, education, experience, impactMetrics, siteContent, skillGroups } from "@/data/site";
import { SlotArrow } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal, ScrollTimelineRail } from "@/components/motion-primitives";

export function ExperiencePage() {
  const { language } = useLanguage();
  const copy = siteContent[language].experiencePage;

  return (
    <main id="content" tabIndex={-1} className="page-shell inner-editorial">
      <header className="editorial-page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="editorial-lead">{copy.intro}</p>
      </header>

      <EditorialReveal>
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

      <section className="editorial-band" aria-labelledby="timeline-heading">
        <p id="timeline-heading" className="eyebrow">
          {copy.timelineTitle}
        </p>

        <ScrollTimelineRail className="scroll-timeline--career">
          <div className="career-list">
            {experience[language].map((item) => (
              <EditorialReveal key={`${item.company}-${item.role}`}>
                <article className="career-item">
                  <p className="career-period">{item.period}</p>
                  <div>
                    <h2>{item.role}</h2>
                    <p className="career-company">{item.company}</p>
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </ScrollTimelineRail>
      </section>

      <section className="editorial-band" aria-labelledby="stack-heading">
        <EditorialReveal className="asymmetric-grid">
          <p id="stack-heading" className="eyebrow">
            {copy.stackTitle}
          </p>
          <dl className="stack-list">
            {skillGroups[language].map((group) => (
              <div key={group.title} className="stack-row">
                <dt>{group.title}</dt>
                <dd>{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </EditorialReveal>
      </section>

      <section className="editorial-band" aria-labelledby="credentials-heading">
        <span id="credentials-heading" className="sr-only">
          {copy.educationTitle} & {copy.certificationsTitle}
        </span>
        <EditorialReveal className="credentials-two-col">
          <div>
            <p className="eyebrow">{copy.educationTitle}</p>
            <dl className="stack-list">
              {education[language].map((item) => (
                <div key={`${item.institution}-${item.degree}`} className="stack-row">
                  <dt>{item.period}</dt>
                  <dd>
                    {item.degree} — {item.institution}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="eyebrow">{copy.certificationsTitle}</p>
            <dl className="stack-list">
              {certifications[language].map((item) => (
                <div key={`${item.provider}-${item.name}`} className="stack-row">
                  <dt>
                    {item.provider} · {item.year}
                  </dt>
                  <dd>{item.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </EditorialReveal>

        <div className="editorial-footer-note">
          <Link href="/projects" className="editorial-inline-link">
            {siteContent[language].projects.allProjects} <SlotArrow size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
