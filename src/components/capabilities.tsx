"use client";

import { capabilities, siteContent } from "@/data/site";
import { useLanguage } from "@/components/language-provider";
import { SectionHeader } from "@/components/section-header";

export function Capabilities() {
  const { language } = useLanguage();
  const copy = siteContent[language].capabilities;

  return (
    <section id="capabilities" className="section-shell capabilities-section" aria-labelledby="capabilities-title">
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} id="capabilities-title" />

      <ol className="capabilities-grid">
        {capabilities[language].map((item, index) => (
          <li key={index} className="capability-card motion-reveal">
            <span className="capability-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
