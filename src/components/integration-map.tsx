"use client";

import { useState } from "react";
import { interactiveContent } from "@/data/interactive";
import { useLanguage } from "@/components/language-provider";
import { SectionHeader } from "@/components/section-header";

export function IntegrationMap() {
  const { language } = useLanguage();
  const copy = interactiveContent[language].ecosystem;
  const [selectedId, setSelectedId] = useState<string>("apis");
  const activeNode = copy.nodes.find((node) => node.id === selectedId) ?? copy.nodes[0];

  const sources = copy.nodes.filter((node) => node.kind === "source");
  const cores = copy.nodes.filter((node) => node.kind === "core");
  const targets = copy.nodes.filter((node) => node.kind === "target");

  return (
    <section id="ecosystem" className="section-shell ecosystem-section" aria-labelledby="ecosystem-title">
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} id="ecosystem-title" />

      <div className="ecosystem-board motion-reveal">
        <div className="ecosystem-columns" role="tablist" aria-label={copy.eyebrow}>
          <div className="ecosystem-col">
            {sources.map((node) => (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selectedId === node.id}
                aria-controls="ecosystem-detail-panel"
                className={selectedId === node.id ? "eco-node is-active" : "eco-node"}
                onClick={() => setSelectedId(node.id)}
              >
                <span className="eco-node-dot" aria-hidden="true" />
                <span>{node.label}</span>
              </button>
            ))}
          </div>

          <span className="ecosystem-arrow" aria-hidden="true">→</span>

          <div className="ecosystem-col ecosystem-col--core">
            {cores.map((node) => (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selectedId === node.id}
                aria-controls="ecosystem-detail-panel"
                className={selectedId === node.id ? "eco-node eco-node--core is-active" : "eco-node eco-node--core"}
                onClick={() => setSelectedId(node.id)}
              >
                <span className="eco-node-dot" aria-hidden="true" />
                <span>{node.label}</span>
              </button>
            ))}
          </div>

          <span className="ecosystem-arrow" aria-hidden="true">→</span>

          <div className="ecosystem-col">
            {targets.map((node) => (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selectedId === node.id}
                aria-controls="ecosystem-detail-panel"
                className={selectedId === node.id ? "eco-node is-active" : "eco-node"}
                onClick={() => setSelectedId(node.id)}
              >
                <span className="eco-node-dot" aria-hidden="true" />
                <span>{node.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="ecosystem-detail-panel" className="ecosystem-detail" role="tabpanel">
          <div className="ecosystem-detail-main">
            <p className="ecosystem-detail-title">{activeNode.label}</p>
            <p className="ecosystem-detail-summary">{activeNode.summary}</p>
          </div>
          <ul className="ecosystem-detail-practices">
            {activeNode.practices.map((practice) => (
              <li key={practice}>{practice}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
