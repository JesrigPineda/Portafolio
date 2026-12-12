"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Ripple = {
  x: number;
  y: number;
  start: number;
  duration: number;
  maxRadius: number;
  rings: number;
};

type BotanicalVariant = "lily-bloom" | "lily-bloom-alt" | "lily-petal" | "lily-leaf";

type DriftSpec = {
  id: string;
  variant: BotanicalVariant;
  size: number;
  depth: number; // 0.48 (far) .. 1.0 (near)
  opacity: number;
  blur?: number;
  hideOnMobile?: boolean;
};

type DriftPhysics = {
  x: number;
  y: number;
  fallSpeed: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
};

const DRIFT_SPECS: DriftSpec[] = [
  { id: "drift-1", variant: "lily-bloom", size: 54, depth: 1.0, opacity: 0.88 },
  { id: "drift-2", variant: "lily-petal", size: 32, depth: 0.88, opacity: 0.78 },
  { id: "drift-3", variant: "lily-leaf", size: 40, depth: 0.82, opacity: 0.68 },
  { id: "drift-4", variant: "lily-bloom-alt", size: 46, depth: 0.72, opacity: 0.72, blur: 0.6 },
  { id: "drift-5", variant: "lily-petal", size: 28, depth: 0.56, opacity: 0.54, blur: 1.2, hideOnMobile: true },
  { id: "drift-6", variant: "lily-bloom", size: 38, depth: 0.52, opacity: 0.5, blur: 1.3, hideOnMobile: true },
  { id: "drift-7", variant: "lily-petal", size: 36, depth: 0.94, opacity: 0.82, hideOnMobile: true },
  { id: "drift-8", variant: "lily-leaf", size: 34, depth: 0.64, opacity: 0.56, blur: 0.8, hideOnMobile: true },
];

function BotanicalArtwork({ variant, id }: { variant: BotanicalVariant; id: string }) {
  const gFront = `${id}-front`;
  const gBack = `${id}-back`;
  const gLeafL = `${id}-leafl`;
  const gLeafR = `${id}-leafr`;

  if (variant === "lily-bloom" || variant === "lily-bloom-alt") {
    const altAngle = variant === "lily-bloom-alt" ? 28 : 0;
    return (
      <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={gFront} cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="var(--lily-throat)" />
            <stop offset="28%" stopColor="var(--lily-bright)" />
            <stop offset="78%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-shade)" />
          </radialGradient>
          <radialGradient id={gBack} cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="var(--lily-throat)" />
            <stop offset="35%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-shade)" />
          </radialGradient>
        </defs>

        <g transform={`rotate(${altAngle} 40 40)`}>
          {/* 3 back outer tepals (slightly shaded for 3D cup depth) */}
          {[60, 180, 300].map((angle) => (
            <g key={`back-${angle}`} transform={`rotate(${angle} 40 40)`}>
              <path
                d="M40 40 C34 30 33 17 40 7 C47 17 46 30 40 40 Z"
                fill={`url(#${gBack})`}
                stroke="var(--lily-stroke)"
                strokeWidth="0.85"
                strokeLinejoin="round"
              />
              <path
                d="M40 38 L40 13"
                stroke="var(--lily-vein)"
                strokeWidth="0.7"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* 3 front inner tepals (brighter, slightly broader like Lilium) */}
          {[0, 120, 240].map((angle) => (
            <g key={`front-${angle}`} transform={`rotate(${angle} 40 40)`}>
              <path
                d="M40 40 C32.5 29 31.5 15 40 5.5 C48.5 15 47.5 29 40 40 Z"
                fill={`url(#${gFront})`}
                stroke="var(--lily-stroke)"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <path
                d="M40 38 C39.5 28 39.5 19 40 11"
                stroke="var(--lily-vein)"
                strokeWidth="0.75"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Delicate throat & golden Lilium stamens */}
          <circle cx="40" cy="40" r="3.4" fill="var(--lily-throat)" opacity="0.9" />
          {[
            { x: 40, y: 29.5 },
            { x: 49, y: 35.5 },
            { x: 46, y: 47.5 },
            { x: 34, y: 47.5 },
            { x: 31, y: 35.5 },
          ].map((pt, idx) => (
            <g key={idx}>
              <path
                d={`M40 40 Q${(40 + pt.x) / 2} ${(40 + pt.y) / 2 - 1} ${pt.x} ${pt.y}`}
                stroke="var(--lily-throat)"
                strokeWidth="0.75"
                strokeLinecap="round"
              />
              <ellipse
                cx={pt.x}
                cy={pt.y}
                rx="1.6"
                ry="0.95"
                transform={`rotate(${idx * 72} ${pt.x} ${pt.y})`}
                fill="var(--lily-stamen)"
              />
            </g>
          ))}
          <circle cx="40" cy="40" r="1.25" fill="var(--lily-stamen)" opacity="0.85" />
        </g>
      </svg>
    );
  }

  if (variant === "lily-petal") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gFront} x1="12%" y1="10%" x2="88%" y2="90%">
            <stop offset="0%" stopColor="var(--lily-bright)" />
            <stop offset="68%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-throat)" />
          </linearGradient>
          <linearGradient id={gBack} x1="18%" y1="10%" x2="92%" y2="92%">
            <stop offset="0%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-shade)" />
          </linearGradient>
        </defs>
        {/* Sculpted curved Lilium tepal split across midrib for 3D light/shadow */}
        <path
          d="M49 9 C31 11 16 25 14 45 C14 50 15.5 53 17.5 54 C28 40 39 25 49 9 Z"
          fill={`url(#${gFront})`}
        />
        <path
          d="M49 9 C49 28 38 48 19.5 54 C18.6 54 18 54 17.5 54 C28 40 39 25 49 9 Z"
          fill={`url(#${gBack})`}
        />
        <path
          d="M49 9 C31 11 16 25 14 45 C14 50 15.5 53 17.5 54 C38 49 49 29 49 9 Z"
          stroke="var(--lily-stroke)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M48 10 C38 25 27 40 16.5 54"
          stroke="var(--lily-vein)"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Slender lance-shaped Lilium sage leaf
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gLeafL} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--leaf-light)" />
          <stop offset="100%" stopColor="var(--leaf-mid)" />
        </linearGradient>
        <linearGradient id={gLeafR} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--leaf-mid)" />
          <stop offset="100%" stopColor="var(--leaf-dark)" />
        </linearGradient>
      </defs>
      <path
        d="M50 7 C28 14 15 32 15 54 C24 44 37 28 50 7 Z"
        fill={`url(#${gLeafL})`}
      />
      <path
        d="M50 7 C47 28 36 46 15 54 C24 44 37 28 50 7 Z"
        fill={`url(#${gLeafR})`}
      />
      <path
        d="M49 8 C37 25 26 40 12 58 M38 21 L30 23 M31 31 L22 34 M25 41 L19 43"
        stroke="var(--leaf-vein)"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WindBotanicalLayer() {
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let width = window.innerWidth;
    let height = window.innerHeight;
    let hidden = document.hidden;
    let lastScrollY = window.scrollY;
    let scrollGust = 0;

    // Distribute lilies, petals, and leaves naturally across the viewport on mount
    const state: DriftPhysics[] = DRIFT_SPECS.map((spec, index) => {
      const slotX = ((index + 0.35) / DRIFT_SPECS.length) * width;
      return {
        x: (slotX + (Math.random() - 0.5) * 150 + width) % width,
        y: Math.random() * height,
        fallSpeed: (16 + Math.random() * 14) * spec.depth,
        swayAmp: 14 + Math.random() * 18,
        swayFreq: 0.52 + Math.random() * 0.48,
        phase: Math.random() * Math.PI * 2,
        rotX: Math.random() * 360,
        rotY: Math.random() * 360,
        rotZ: Math.random() * 360,
        rotSpeedX: (12 + Math.random() * 22) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedY: (16 + Math.random() * 24) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedZ: (7 + Math.random() * 16) * (Math.random() > 0.5 ? 1 : -1),
      };
    });

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollGust = Math.max(-140, Math.min(180, scrollGust + delta * 0.38));
    };

    const onVisibilityChange = () => {
      hidden = document.hidden;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;

      // Natural layered wind gusts reminiscent of MGS Delta: Snake Eater flower field
      const baseWind =
        19 +
        Math.sin(t * 0.24) * 17 +
        Math.sin(t * 0.63 + 1.3) * 11 +
        Math.max(0, Math.sin(t * 0.14 - 0.6)) * 26;

      scrollGust *= Math.pow(0.08, dt);
      const totalWind = baseWind + scrollGust;

      for (let i = 0; i < DRIFT_SPECS.length; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const spec = DRIFT_SPECS[i];
        const item = state[i];

        const flutterX = Math.sin(t * item.swayFreq + item.phase) * item.swayAmp;
        const flutterY = Math.cos(t * item.swayFreq * 1.4 + item.phase) * 6.5;

        item.x += (totalWind * spec.depth + flutterX * 0.6) * dt;
        item.y += (item.fallSpeed + flutterY * 0.5 + Math.abs(scrollGust) * 0.12 * spec.depth) * dt;

        const gustSpin = 1 + Math.min(Math.abs(totalWind) / 72, 1.35);
        item.rotX += item.rotSpeedX * gustSpin * dt;
        item.rotY += item.rotSpeedY * gustSpin * dt;
        item.rotZ += item.rotSpeedZ * gustSpin * dt;

        const margin = 84;
        if (item.y > height + margin) {
          item.y = -margin;
          item.x = Math.random() * (width + margin) - margin * 0.5;
        } else if (item.y < -margin * 1.4) {
          item.y = height + margin * 0.6;
        }

        if (item.x > width + margin) {
          item.x = -margin;
          item.y = Math.random() * height * 0.85;
        } else if (item.x < -margin * 1.4) {
          item.x = width + margin * 0.6;
        }

        el.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) rotateX(${item.rotX.toFixed(1)}deg) rotateY(${item.rotY.toFixed(1)}deg) rotateZ(${item.rotZ.toFixed(1)}deg)`;
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div className="ambient-leaves-layer" aria-hidden="true">
      {DRIFT_SPECS.map((spec, index) => (
        <div
          key={spec.id}
          ref={(node) => {
            itemRefs.current[index] = node;
          }}
          className={`ambient-leaf ${spec.hideOnMobile ? "ambient-leaf--desktop-only" : ""}`}
          style={{
            width: spec.size,
            height: spec.size,
            opacity: spec.opacity,
            filter: spec.blur ? `blur(${spec.blur}px)` : undefined,
          }}
        >
          <div className="ambient-leaf-inner">
            <BotanicalArtwork variant={spec.variant} id={spec.id} />
          </div>
        </div>
      ))}
    </div>
  );
}

function WaterRipplesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let hidden = document.hidden;
    let lastPointerSpawn = 0;
    const ripples: Ripple[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const spawnRipple = (x: number, y: number, maxRadius?: number) => {
      if (ripples.length >= 12) {
        ripples.shift();
      }
      ripples.push({
        x,
        y,
        start: performance.now(),
        duration: 2800 + Math.random() * 1400,
        maxRadius: maxRadius ?? 68 + Math.random() * 88,
        rings: Math.random() > 0.35 ? 3 : 2,
      });
    };

    const spawnRandomRaindrop = () => {
      const x = width * (0.04 + Math.random() * 0.92);
      const y = height * (0.05 + Math.random() * 0.9);
      spawnRipple(x, y);
    };

    const timers: number[] = [];
    let nextDropTimer = 0;

    timers.push(window.setTimeout(spawnRandomRaindrop, 650));
    timers.push(window.setTimeout(spawnRandomRaindrop, 1450));

    const scheduleNextDrop = () => {
      const delay = 850 + Math.random() * 1300;
      nextDropTimer = window.setTimeout(() => {
        if (!hidden) {
          spawnRandomRaindrop();
          if (Math.random() < 0.28) {
            const followUp = window.setTimeout(() => {
              if (!hidden) spawnRandomRaindrop();
            }, 220 + Math.random() * 320);
            timers.push(followUp);
          }
        }
        scheduleNextDrop();
      }, delay);
    };
    scheduleNextDrop();

    const onPointerDown = (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastPointerSpawn < 260) return;
      lastPointerSpawn = now;
      spawnRipple(event.clientX, event.clientY, 130);
    };

    const onVisibilityChange = () => {
      hidden = document.hidden;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (hidden) return;

      ctx.clearRect(0, 0, width, height);
      if (ripples.length === 0) return;

      const isDark = document.documentElement.classList.contains("dark");
      const rgb = isDark ? "148, 198, 174" : "62, 102, 84";
      const baseAlpha = isDark ? 0.13 : 0.115;

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        const elapsed = now - ripple.start;
        const progress = elapsed / ripple.duration;

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        if (elapsed < 150) {
          const dotAlpha = (1 - elapsed / 150) * baseAlpha * 1.45;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, 1.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${dotAlpha.toFixed(4)})`;
          ctx.fill();
        }

        for (let r = 0; r < ripple.rings; r += 1) {
          const ringOffset = r * 0.12;
          const localP = (progress - ringOffset) / (1 - ringOffset);
          if (localP <= 0 || localP >= 1) continue;

          const eased = 1 - Math.pow(1 - localP, 2.35);
          const radius = 2.5 + eased * ripple.maxRadius;
          const fadeIn = Math.min(localP * 6, 1);
          const fadeOut = Math.pow(1 - localP, 1.85);
          const ringWeight = 1 - r * 0.25;
          const alpha = baseAlpha * fadeIn * fadeOut * ringWeight;

          if (alpha <= 0.002) continue;

          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(4)})`;
          ctx.lineWidth = Math.max(0.55, 1.1 - r * 0.22);
          ctx.stroke();
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(nextDropTimer);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-water-canvas" aria-hidden="true" />;
}

export function OrganicAmbient() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div className="organic-ambient" aria-hidden="true">
      <WaterRipplesCanvas />
      <WindBotanicalLayer />
    </div>
  );
}
