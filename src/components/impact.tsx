"use client";

import { impactMetrics, siteContent } from "@/data/site";
import { useLanguage } from "@/components/language-provider";
import { SectionHeader } from "@/components/section-header";

export function Impact() {
  const { language } = useLanguage();
  const copy = siteContent[language].impact;

  return (
    <section id="impact" className="section-shell impact-section" aria-labelledby="impact-title">
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} id="impact-title" />

      <dl className="impact-grid">
        {impactMetrics[language].map((metric, index) => (
          <div key={index} className="impact-card motion-reveal">
            <dt className="impact-label">{metric.label}</dt>
            <dd className="impact-value">{metric.value}</dd>
            <dd className="impact-context">{metric.context}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
