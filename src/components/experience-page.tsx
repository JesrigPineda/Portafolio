"use client";

import Link from "next/link";
import {
  aiPractice,
  careerGroups,
  certifications,
  education,
  impactMetrics,
  siteContent,
  skillGroups,
} from "@/data/site";
import { ArrowUpRightIcon, SlotArrow } from "@/components/icons";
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
            {careerGroups[language].map((group) => {
              const isMultiRole = group.roles.length > 1;
              return (
                <EditorialReveal key={group.company}>
                  <article className="career-item">
                    <div className="career-meta">
                      <p className="career-period">{group.period}</p>
                      <h2 className="career-company-title">{group.company}</h2>
                    </div>

                    <div className="career-body">
                      <p className="career-context">{group.context}</p>

                      <div className={isMultiRole ? "career-roles career-roles--progression" : "career-roles"}>
                        {group.roles.map((roleItem) => (
                          <div key={`${group.company}-${roleItem.role}`} className="career-role-node">
                            <div className="career-role-header">
                              <h3>{roleItem.role}</h3>
                              {isMultiRole && <span className="career-role-period">{roleItem.period}</span>}
                            </div>
                            <ul>
                              {roleItem.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                </EditorialReveal>
              );
            })}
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

      <section className="editorial-band" aria-labelledby="ai-practice-heading">
        <EditorialReveal className="asymmetric-grid">
          <p id="ai-practice-heading" className="eyebrow">
            {copy.aiTitle}
          </p>
          <div className="narrative-body">
            <p className="editorial-prose ai-practice-lead">{copy.aiSubtitle}</p>
            <div className="ai-practice-grid">
              {aiPractice[language].map((item, index) => (
                <article key={index} className="ai-practice-card">
                  <span className="ai-practice-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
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
                  <dd className="credential-cell">
                    <span>{item.name}</span>
                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="credential-verify-link"
                        aria-label={`${copy.verifyCredential}: ${item.name}`}
                      >
                        {copy.verifyCredential} <ArrowUpRightIcon width={12} height={12} />
                      </a>
                    )}
                  </dd>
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
