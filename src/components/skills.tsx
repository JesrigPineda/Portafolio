"use client";

import { certifications, siteContent, skillGroups } from "@/data/site";
import { useLanguage } from "@/components/language-provider";

export function Skills() {
  const { language } = useLanguage();
  const copy = siteContent[language].about;

  return (
    <section id="about" className="section-shell about-section" aria-labelledby="about-title">
      <div className="about-copy motion-reveal">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="about-title" className="section-title">{copy.title}</h2>
        <p className="section-copy">{copy.copy}</p>
      </div>

      <section className="stack-column motion-reveal" id="skills" aria-labelledby="stack-title">
        <h3 id="stack-title">{copy.stack}</h3>
        <dl className="stack-list">
          {skillGroups[language].map((group) => (
            <div key={group.title} className="stack-row">
              <dt>{group.title}</dt>
              <dd>{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>

        <div className="certifications-block" id="certifications">
          <h3 id="certifications-title">{copy.certifications}</h3>
          <dl className="stack-list" aria-labelledby="certifications-title">
            {certifications[language].map((item) => (
              <div key={`${item.provider}-${item.name}`} className="stack-row">
                <dt>{item.provider} · {item.year}</dt>
                <dd>{item.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </section>
  );
}
