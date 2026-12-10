"use client";

import type { HomeVisualKind } from "../../content/projects/types";
import { ParallaxFrame } from "@/components/motion-primitives";

type Props = {
  kind: HomeVisualKind;
  labels: string[];
  description: string;
  indexLabel: string;
  slug: string;
};

export function ProjectDiagram({ kind, labels }: { kind: HomeVisualKind; labels: string[] }) {
  if (kind === "commerce") {
    return (
      <div className="selected-work-diagram diagram-commerce" aria-hidden="true">
        {labels.map((label) => (
          <span className="diagram-node" key={label}>
            {label}
          </span>
        ))}
      </div>
    );
  }

  if (kind === "health") {
    return (
      <div className="selected-work-diagram diagram-health" aria-hidden="true">
        <div className="diagram-health-sources">
          {labels.slice(0, 3).map((label) => (
            <span className="diagram-node" key={label}>
              {label}
            </span>
          ))}
        </div>
        <svg className="diagram-health-connections" viewBox="0 0 100 30" preserveAspectRatio="none" focusable="false" aria-hidden="true">
          <path d="M16 0 L50 30 M50 0 L50 30 M84 0 L50 30" />
        </svg>
        <span className="diagram-node diagram-core">{labels[3]}</span>
        <span className="diagram-stem" />
        <span className="diagram-node diagram-result">{labels[4]}</span>
      </div>
    );
  }

  return (
    <div className="selected-work-diagram diagram-agent" aria-hidden="true">
      <span className="diagram-node diagram-person">{labels[0]}</span>
      <span className="diagram-stem" />
      <span className="diagram-node diagram-core">{labels[1]}</span>
      <div className="diagram-agent-branches">
        <svg viewBox="0 0 100 30" preserveAspectRatio="none" focusable="false" aria-hidden="true">
          <path d="M50 0 L25 30 M50 0 L75 30" />
        </svg>
        <span className="diagram-node">{labels[2]}</span>
        <span className="diagram-node">{labels[3]}</span>
      </div>
    </div>
  );
}

export function ProjectVisual({ kind, labels, description, indexLabel, slug }: Props) {
  return (
    <div className={`editorial-project-frame editorial-project-frame--${slug}`} role="img" aria-label={description}>
      <span className="selected-work-visual-index" aria-hidden="true">
        {indexLabel}
      </span>
      <ParallaxFrame className="editorial-parallax-stage">
        <ProjectDiagram kind={kind} labels={labels} />
      </ParallaxFrame>
    </div>
  );
}
