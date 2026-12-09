"use client";

import Link from "next/link";
import { siteContent } from "@/data/site";
import { useLanguage } from "@/components/language-provider";
import { EditorialReveal } from "@/components/motion-primitives";

export function ArticlesPage() {
  const { language } = useLanguage();
  const copy = siteContent[language].articlesPage;

  return (
    <main id="content" tabIndex={-1} className="page-shell inner-editorial">
      <header className="editorial-page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p className="editorial-lead">{copy.intro}</p>
      </header>

      <section className="editorial-band" aria-labelledby="upcoming-articles-heading">
        <EditorialReveal className="asymmetric-grid">
          <p id="upcoming-articles-heading" className="eyebrow">
            {copy.upcomingTitle}
          </p>
          <div className="narrative-body">
            <ul className="articles-upcoming-list">
              {copy.upcoming.map((item, index) => (
                <li key={index} className="article-upcoming-row">
                  <div className="article-upcoming-meta">
                    <span className="article-status-pill">{copy.statusLabel}</span>
                    <span className="article-topic">{item.topic}</span>
                  </div>
                  <h2>{item.title}</h2>
                </li>
              ))}
            </ul>
            <p className="editorial-prose editorial-note-muted">{copy.note}</p>
            <Link href="/projects" className="editorial-inline-link">
              {copy.ctaProjects} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </EditorialReveal>
      </section>
    </main>
  );
}
