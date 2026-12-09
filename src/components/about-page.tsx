"use client";

import Link from "next/link";
import { editorial } from "@/data/editorial";
import { certifications, education, experience, links } from "@/data/site";
import { useLanguage } from "@/components/language-provider";

export function AboutPage() {
  const { language } = useLanguage();
  const copy = editorial[language];

  return (
    <main id="content" tabIndex={-1} className="inner-page about-page content-wrap">
      <div className="page-intro">
        <p className="eyebrow">{copy.about.eyebrow}</p>
        <h1>{copy.about.title}</h1>
        <p>{copy.about.intro}</p>
      </div>

      <div className="about-feature">
        <span>↳ 01</span>
        <p>{copy.about.closing}</p>
      </div>

      <section className="about-career" aria-labelledby="career-title">
        <div className="section-intro">
          <p className="eyebrow">{copy.common.experience}</p>
          <h2 id="career-title">{copy.about.career}</h2>
        </div>

        <div className="career-list">
          {experience[language].map((item) => (
            <article key={`${item.company}-${item.role}`} className="career-item">
              <p className="career-period">{item.period}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="career-company">{item.company}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-credentials" aria-labelledby="education-title">
        <div>
          <h2 id="education-title" className="about-credentials-title">{copy.about.education}</h2>
          <dl className="stack-list">
            {education[language].map((item) => (
              <div key={`${item.institution}-${item.degree}`} className="stack-row">
                <dt>{item.period}</dt>
                <dd>{item.degree} — {item.institution}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 id="about-certifications-title" className="about-credentials-title">{copy.about.certifications}</h2>
          <dl className="stack-list">
            {certifications[language].map((item) => (
              <div key={`${item.provider}-${item.name}`} className="stack-row">
                <dt>{item.provider} · {item.year}</dt>
                <dd>{item.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="about-links">
        <a className="text-link" href={links.linkedin} target="_blank" rel="noopener noreferrer">
          {copy.common.cv} ↗
        </a>
        <Link className="text-link" href="/#projects">
          {copy.common.allWork} ↗
        </Link>
      </div>
    </main>
  );
}
