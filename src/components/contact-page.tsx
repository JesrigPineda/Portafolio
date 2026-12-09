"use client";

import { links, siteContent } from "@/data/site";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal, Magnetic } from "@/components/motion-primitives";

export function ContactPage() {
  const { language } = useLanguage();
  const copy = siteContent[language].contactPage;

  return (
    <main id="content" tabIndex={-1} className="page-shell inner-editorial">
      <header className="editorial-page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="editorial-lead">{copy.intro}</p>
      </header>

      <section className="editorial-band" aria-label={copy.channelsLabel}>
        <EditorialReveal className="asymmetric-grid">
          <p className="eyebrow">{copy.channelsLabel}</p>
          <div className="narrative-body">
            <dl className="stack-list">
              <div className="stack-row">
                <dt>{copy.availabilityLabel}</dt>
                <dd>{copy.availabilityValue}</dd>
              </div>
              <div className="stack-row">
                <dt>{copy.focusLabel}</dt>
                <dd>{copy.focusValue}</dd>
              </div>
            </dl>

            <div className="hero-actions">
              <Magnetic>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="button button-primary">
                  {copy.linkedin} <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="button button-secondary">
                  {copy.github} <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </EditorialReveal>
      </section>
    </main>
  );
}
