"use client";

import Link from "next/link";
import { useState } from "react";
import { interactiveContent } from "@/data/interactive";
import { useLanguage } from "@/components/language-provider";
import { SectionHeader } from "@/components/section-header";

export function FailureSimulator() {
  const { language } = useLanguage();
  const copy = interactiveContent[language].simulator;
  const [selectedId, setSelectedId] = useState<string>(copy.scenarios[0].id);
  const active = copy.scenarios.find((scenario) => scenario.id === selectedId) ?? copy.scenarios[0];

  return (
    <section id="simulator" className="section-shell simulator-section" aria-labelledby="simulator-title">
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} id="simulator-title" />

      <div className="simulator-shell motion-reveal">
        <div className="interactive-tabs" role="tablist" aria-label={copy.eyebrow}>
          {copy.scenarios.map((scenario, index) => (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={selectedId === scenario.id}
              aria-controls="simulator-panel"
              className={selectedId === scenario.id ? "interactive-tab is-active" : "interactive-tab"}
              onClick={() => setSelectedId(scenario.id)}
            >
              <span className="interactive-tab-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{scenario.tabLabel}</span>
            </button>
          ))}
        </div>

        <div id="simulator-panel" className="simulator-panel" role="tabpanel">
          <div className="simulator-header">
            <h3>{active.title}</h3>
            <Link className="selected-work-link" href={`/projects/${active.projectSlug}`}>
              {copy.viewCase} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ol className="simulator-pipeline" aria-label={active.title}>
            {active.steps.map((step, index) => (
              <li
                key={index}
                className={step.highlight ? "simulator-step simulator-step--highlight" : "simulator-step"}
              >
                <span className="simulator-step-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step.label}</span>
              </li>
            ))}
          </ol>

          <div className="simulator-grid">
            <div className="simulator-log-card">
              <p className="simulator-label">{copy.logLabel}</p>
              <pre>
                <code>{active.log}</code>
              </pre>
            </div>

            <div className="simulator-decision-card">
              <p className="simulator-label">{copy.decisionLabel}</p>
              <p className="simulator-decision-copy">{active.decision}</p>
              <p className="simulator-note">{active.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
