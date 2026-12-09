"use client";

import Link from "next/link";
import { useState } from "react";
import { interactiveContent } from "@/data/interactive";
import { useLanguage } from "@/components/language-provider";
import { SectionHeader } from "@/components/section-header";

export function Capabilities() {
  const { language } = useLanguage();
  const fit = interactiveContent[language].fit;
  const principles = interactiveContent[language].principles;
  const [selectedId, setSelectedId] = useState<string>(fit.options[0].id);
  const active = fit.options.find((option) => option.id === selectedId) ?? fit.options[0];

  return (
    <section id="capabilities" className="section-shell capabilities-section" aria-labelledby="capabilities-title">
      <SectionHeader eyebrow={fit.eyebrow} title={fit.title} description={fit.description} id="capabilities-title" />

      <div className="fit-shell motion-reveal">
        <div className="interactive-tabs" role="tablist" aria-label={fit.eyebrow}>
          {fit.options.map((option, index) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={selectedId === option.id}
              aria-controls="fit-panel"
              className={selectedId === option.id ? "interactive-tab is-active" : "interactive-tab"}
              onClick={() => setSelectedId(option.id)}
            >
              <span className="interactive-tab-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{option.tabLabel}</span>
            </button>
          ))}
        </div>

        <div id="fit-panel" className="fit-panel" role="tabpanel">
          <div className="fit-panel-header">
            <h3>{active.headline}</h3>
            <Link className="selected-work-link" href={`/projects/${active.projectSlug}`}>
              {fit.caseLink}: {active.projectLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="fit-grid">
            <div className="fit-block">
              <p className="fit-label">{fit.painLabel}</p>
              <p className="fit-copy">{active.pain}</p>
            </div>

            <div className="fit-block">
              <p className="fit-label">{fit.evidenceLabel}</p>
              <p className="fit-copy">{active.evidence}</p>
            </div>
          </div>

          <div className="fit-weeks">
            <p className="fit-label">{fit.weeksLabel}</p>
            <ol className="fit-weeks-list">
              {active.firstTwoWeeks.map((step, index) => (
                <li key={index}>
                  <span className="fit-step-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="principles-block motion-reveal">
        <div className="principles-header">
          <p className="eyebrow">{principles.eyebrow}</p>
          <h3>{principles.title}</h3>
        </div>

        <div className="principles-grid">
          {principles.items.map((item, index) => (
            <article key={index} className="principle-card">
              <h4>{item.title}</h4>
              <dl className="principle-contrast">
                <div className="principle-do">
                  <dt>{principles.doLabel}</dt>
                  <dd>{item.doText}</dd>
                </div>
                <div className="principle-avoid">
                  <dt>{principles.avoidLabel}</dt>
                  <dd>{item.avoidText}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
