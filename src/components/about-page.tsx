"use client";

import Link from "next/link";
import { engineeringPrinciples, siteContent } from "@/data/site";
import { SlotArrow } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal } from "@/components/motion-primitives";

export function AboutPage() {
  const { language } = useLanguage();
  const copy = siteContent[language].aboutPage;
  const principles = engineeringPrinciples[language];

  return (
    <main id="content" tabIndex={-1} className="page-shell inner-editorial">
      <header className="editorial-page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="editorial-lead">{copy.intro}</p>
      </header>

      <section className="editorial-band" aria-label={copy.eyebrow}>
        <EditorialReveal className="asymmetric-grid">
          <p className="eyebrow">01</p>
          <div className="narrative-body">
            {copy.body.map((paragraph) => (
              <p key={paragraph} className="editorial-prose">
                {paragraph}
              </p>
            ))}
          </div>
        </EditorialReveal>
      </section>

      <section className="editorial-band" aria-labelledby="principles-heading">
        <EditorialReveal>
          <p className="eyebrow">{copy.principlesEyebrow}</p>
          <h2 id="principles-heading" className="editorial-h2">
            {copy.principlesTitle}
          </h2>
        </EditorialReveal>

        <div className="principles-editorial-list">
          {principles.map((item, index) => (
            <EditorialReveal key={index} delay={index * 0.05}>
              <article className="principle-editorial-row">
                <h3>
                  <span className="principle-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.title}
                </h3>
                <dl className="principle-editorial-dl">
                  <div>
                    <dt>{copy.doLabel}</dt>
                    <dd>{item.doText}</dd>
                  </div>
                  <div>
                    <dt>{copy.avoidLabel}</dt>
                    <dd>{item.avoidText}</dd>
                  </div>
                </dl>
              </article>
            </EditorialReveal>
          ))}
        </div>

        <div className="editorial-footer-note editorial-footer-note--row">
          <Link href="/experience" className="editorial-inline-link">
            {copy.ctaExperience} <SlotArrow size={15} />
          </Link>
          <Link href="/projects" className="editorial-inline-link">
            {copy.ctaProjects} <SlotArrow size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
