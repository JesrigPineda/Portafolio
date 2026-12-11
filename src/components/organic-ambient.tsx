"use client";

import { m, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

type Ripple = {
  x: number;
  y: number;
  start: number;
  duration: number;
  maxRadius: number;
  rings: number;
};

type LeafConfig = {
  id: string;
  variant: "eucalyptus" | "olive" | "maple-soft" | "willow";
  size: number;
  initialLeft: string;
  initialTop: string;
  xRange: [number, number];
  yRange: [number, number];
  rotXRange: [number, number];
  rotYRange: [number, number];
  rotZRange: [number, number];
  opacity: number;
  blur?: number;
  breezeClass: string;
  hideOnMobile?: boolean;
};

const LEAVES: LeafConfig[] = [
  {
    id: "leaf-1",
    variant: "eucalyptus",
    size: 46,
    initialLeft: "86%",
    initialTop: "14%",
    xRange: [0, -145],
    yRange: [0, 310],
    rotXRange: [14, 58],
    rotYRange: [-22, 46],
    rotZRange: [-18, 42],
    opacity: 0.72,
    breezeClass: "ambient-leaf-breeze--a",
  },
  {
    id: "leaf-2",
    variant: "olive",
    size: 38,
    initialLeft: "7%",
    initialTop: "36%",
    xRange: [0, 120],
    yRange: [0, 260],
    rotXRange: [-18, 42],
    rotYRange: [26, -38],
    rotZRange: [24, -36],
    opacity: 0.64,
    breezeClass: "ambient-leaf-breeze--b",
  },
  {
    id: "leaf-3",
    variant: "willow",
    size: 34,
    initialLeft: "91%",
    initialTop: "62%",
    xRange: [0, -110],
    yRange: [0, 210],
    rotXRange: [22, -34],
    rotYRange: [-30, 35],
    rotZRange: [12, 64],
    opacity: 0.44,
    blur: 1.3,
    breezeClass: "ambient-leaf-breeze--c",
    hideOnMobile: true,
  },
  {
    id: "leaf-4",
    variant: "maple-soft",
    size: 42,
    initialLeft: "12%",
    initialTop: "74%",
    xRange: [0, 135],
    yRange: [0, -190],
    rotXRange: [-12, 48],
    rotYRange: [-18, 52],
    rotZRange: [-28, 28],
    opacity: 0.56,
    breezeClass: "ambient-leaf-breeze--d",
    hideOnMobile: true,
  },
];

function LeafArtwork({ variant, id }: { variant: LeafConfig["variant"]; id: string }) {
  const gradLeft = `${id}-grad-l`;
  const gradRight = `${id}-grad-r`;

  if (variant === "olive") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradLeft} x1="12%" y1="10%" x2="88%" y2="90%">
            <stop offset="0%" stopColor="var(--leaf-light)" />
            <stop offset="100%" stopColor="var(--leaf-mid)" />
          </linearGradient>
          <linearGradient id={gradRight} x1="15%" y1="12%" x2="90%" y2="88%">
            <stop offset="0%" stopColor="var(--leaf-mid)" />
            <stop offset="100%" stopColor="var(--leaf-dark)" />
          </linearGradient>
        </defs>
        {/* Left curved half for subtle 3D shading */}
        <path
          d="M32 6 C18 18 14 36 28 54 C30 56 31.5 57 32 57 L32 6 Z"
          fill={`url(#${gradLeft})`}
        />
        {/* Right shaded half */}
        <path
          d="M32 6 C46 18 50 36 36 54 C34 56 32.5 57 32 57 L32 6 Z"
          fill={`url(#${gradRight})`}
        />
        {/* Midrib + delicate veins */}
        <path
          d="M32 8 C32 24 32 42 32 60 M32 20 L24 26 M32 30 L22 36 M32 40 L25 45 M32 23 L40 29 M32 34 L41 40 M32 44 L38 48"
          stroke="var(--leaf-vein)"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "willow") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradLeft} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--leaf-light)" />
            <stop offset="100%" stopColor="var(--leaf-mid)" />
          </linearGradient>
          <linearGradient id={gradRight} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--leaf-mid)" />
            <stop offset="100%" stopColor="var(--leaf-dark)" />
          </linearGradient>
        </defs>
        <path
          d="M48 6 C26 14 14 32 16 54 C24 44 36 28 48 6 Z"
          fill={`url(#${gradLeft})`}
        />
        <path
          d="M48 6 C46 28 36 46 16 54 C24 44 36 28 48 6 Z"
          fill={`url(#${gradRight})`}
        />
        <path
          d="M47 7 C36 24 25 39 12 58 M38 20 L30 22 M31 30 L22 33 M25 40 L19 42 M35 25 L37 33 M29 35 L30 42"
          stroke="var(--leaf-vein)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "maple-soft") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradLeft} x1="10%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="var(--leaf-light)" />
            <stop offset="100%" stopColor="var(--leaf-mid)" />
          </linearGradient>
          <linearGradient id={gradRight} x1="15%" y1="15%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="var(--leaf-mid)" />
            <stop offset="100%" stopColor="var(--leaf-dark)" />
          </linearGradient>
        </defs>
        <path
          d="M32 7 C20 15 10 27 16 42 C20 50 27 53 32 54 L32 7 Z"
          fill={`url(#${gradLeft})`}
        />
        <path
          d="M32 7 C44 15 54 27 48 42 C44 50 37 53 32 54 L32 7 Z"
          fill={`url(#${gradRight})`}
        />
        <path
          d="M32 9 L32 60 M32 22 L20 29 M32 33 L18 40 M32 43 L24 48 M32 24 L44 31 M32 35 L45 42 M32 45 L40 49"
          stroke="var(--leaf-vein)"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Default: sculpted botanical eucalyptus leaf
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradLeft} x1="8%" y1="8%" x2="92%" y2="92%">
          <stop offset="0%" stopColor="var(--leaf-light)" />
          <stop offset="65%" stopColor="var(--leaf-mid)" />
          <stop offset="100%" stopColor="var(--leaf-dark)" />
        </linearGradient>
        <linearGradient id={gradRight} x1="20%" y1="10%" x2="95%" y2="95%">
          <stop offset="0%" stopColor="var(--leaf-mid)" />
          <stop offset="100%" stopColor="var(--leaf-dark)" />
        </linearGradient>
      </defs>
      <path
        d="M52 10 C32 10 14 22 14 42 C14 48 16 51 18 52 C29 39 40 25 52 10 Z"
        fill={`url(#${gradLeft})`}
      />
      <path
        d="M52 10 C52 30 40 50 20 52 C19 52 18.4 52 18 52 C29 39 40 25 52 10 Z"
        fill={`url(#${gradRight})`}
      />
      <path
        d="M51 11 C39 26 27 40 12 56 M40 22 L28 22 M33 31 L20 32 M26 40 L17 42 M38 25 L41 36 M31 34 L33 44"
        stroke="var(--leaf-vein)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WindLeaf({
  config,
  progress,
}: {
  config: LeafConfig;
  progress: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(progress, [0, 1], config.xRange);
  const y = useTransform(progress, [0, 1], config.yRange);
  const rotateX = useTransform(progress, [0, 1], config.rotXRange);
  const rotateY = useTransform(progress, [0, 1], config.rotYRange);
  const rotateZ = useTransform(progress, [0, 1], config.rotZRange);

  return (
    <m.div
      className={`ambient-leaf ${config.hideOnMobile ? "ambient-leaf--desktop-only" : ""}`}
      style={{
        left: config.initialLeft,
        top: config.initialTop,
        width: config.size,
        height: config.size,
        opacity: config.opacity,
        filter: config.blur ? `blur(${config.blur}px)` : undefined,
        x,
        y,
        rotateX,
        rotateY,
        rotateZ,
      }}
    >
      <div className={`ambient-leaf-inner ${config.breezeClass}`}>
        <LeafArtwork variant={config.variant} id={config.id} />
      </div>
    </m.div>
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
      if (ripples.length >= 6) {
        ripples.shift();
      }
      ripples.push({
        x,
        y,
        start: performance.now(),
        duration: 3400 + Math.random() * 900,
        maxRadius: maxRadius ?? 115 + Math.random() * 65,
        rings: 3,
      });
    };

    const spawnAmbientDrop = () => {
      // Favor outer margins / open calm areas so ripples frame the editorial typography
      const onLeft = Math.random() > 0.5;
      const x = onLeft
        ? width * (0.06 + Math.random() * 0.24)
        : width * (0.7 + Math.random() * 0.24);
      const y = height * (0.14 + Math.random() * 0.72);
      spawnRipple(x, y);
    };

    // Initial calm droplet shortly after load
    const initialTimer = window.setTimeout(spawnAmbientDrop, 1400);
    let nextDropTimer = 0;

    const scheduleNextDrop = () => {
      const delay = 3800 + Math.random() * 2400;
      nextDropTimer = window.setTimeout(() => {
        if (!hidden) spawnAmbientDrop();
        scheduleNextDrop();
      }, delay);
    };
    scheduleNextDrop();

    const onPointerDown = (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastPointerSpawn < 320) return;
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
      const baseAlpha = isDark ? 0.12 : 0.11;

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        const elapsed = now - ripple.start;
        const progress = elapsed / ripple.duration;

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        // Tiny droplet contact point in first 160ms
        if (elapsed < 160) {
          const dotAlpha = (1 - elapsed / 160) * baseAlpha * 1.4;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${dotAlpha.toFixed(4)})`;
          ctx.fill();
        }

        // Concentric water rings with natural ease-out expansion
        for (let r = 0; r < ripple.rings; r += 1) {
          const ringOffset = r * 0.12;
          const localP = (progress - ringOffset) / (1 - ringOffset);
          if (localP <= 0 || localP >= 1) continue;

          const eased = 1 - Math.pow(1 - localP, 2.4);
          const radius = 3 + eased * ripple.maxRadius;
          const fadeIn = Math.min(localP * 6, 1);
          const fadeOut = Math.pow(1 - localP, 1.8);
          const ringWeight = 1 - r * 0.24;
          const alpha = baseAlpha * fadeIn * fadeOut * ringWeight;

          if (alpha <= 0.002) continue;

          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(4)})`;
          ctx.lineWidth = Math.max(0.6, 1.15 - r * 0.22);
          ctx.stroke();
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(initialTimer);
      window.clearTimeout(nextDropTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-water-canvas" aria-hidden="true" />;
}

export function OrganicAmbient() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  // Low-stiffness spring simulates wind inertia carrying leaves after scroll settles
  const windProgress = useSpring(scrollYProgress, {
    stiffness: 42,
    damping: 20,
    mass: 0.9,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <div className="organic-ambient" aria-hidden="true">
      <WaterRipplesCanvas />
      <div className="ambient-leaves-layer">
        {LEAVES.map((leaf) => (
          <WindLeaf key={leaf.id} config={leaf} progress={windProgress} />
        ))}
      </div>
    </div>
  );
}
