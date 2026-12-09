"use client";

import { useEffect, useRef } from "react";
import { interactiveContent } from "@/data/interactive";
import { impactMetrics, links } from "@/data/site";
import { useLanguage } from "@/components/language-provider";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export function ExecutiveBrief({ isOpen, onClose }: Props) {
  const { language } = useLanguage();
  const copy = interactiveContent[language].brief;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="brief-backdrop" role="presentation" onClick={onClose}>
      <div
        className="brief-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="brief-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="brief-header">
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 id="brief-title">{copy.title}</h2>
            <p className="brief-subtitle">{copy.subtitle}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="brief-close"
            onClick={onClose}
            aria-label={copy.close}
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <p className="brief-availability">
          <span className="availability-dot" aria-hidden="true" />
          {copy.availability}
        </p>

        <p className="brief-summary">{copy.summary}</p>

        <div className="brief-section">
          <h3>{copy.metricsTitle}</h3>
          <dl className="brief-metrics">
            {impactMetrics[language].map((metric, index) => (
              <div key={index} className="brief-metric">
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="brief-section">
          <h3>{copy.focusTitle}</h3>
          <ul className="brief-list">
            {copy.focusItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="brief-section">
          <h3>{copy.stackTitle}</h3>
          <p className="brief-stack">{copy.stackSummary}</p>
        </div>

        <div className="brief-actions">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="button button-primary">
            {copy.ctaLinkedin} <span aria-hidden="true">↗</span>
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="button button-secondary">
            {copy.ctaGithub} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
