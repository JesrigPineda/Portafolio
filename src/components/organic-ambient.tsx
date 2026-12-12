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

type PetalVariant = "graceful" | "slender" | "broad";

type PetalSpec = {
  id: string;
  variant: PetalVariant;
  size: number;
  depth: number; // 0.48 (far) .. 1.0 (near)
  opacity: number;
  blur?: number;
  hideOnMobile?: boolean;
};

type PetalPhysics = {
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

const PETAL_SPECS: PetalSpec[] = [
  { id: "petal-1", variant: "graceful", size: 38, depth: 1.0, opacity: 0.88 },
  { id: "petal-2", variant: "slender", size: 32, depth: 0.86, opacity: 0.78 },
  { id: "petal-3", variant: "broad", size: 36, depth: 0.92, opacity: 0.82 },
  { id: "petal-4", variant: "graceful", size: 28, depth: 0.62, opacity: 0.56, blur: 1.0 },
  { id: "petal-5", variant: "slender", size: 26, depth: 0.54, opacity: 0.48, blur: 1.3, hideOnMobile: true },
  { id: "petal-6", variant: "broad", size: 34, depth: 0.95, opacity: 0.84, hideOnMobile: true },
  { id: "petal-7", variant: "graceful", size: 30, depth: 0.74, opacity: 0.68, hideOnMobile: true },
  { id: "petal-8", variant: "slender", size: 24, depth: 0.48, opacity: 0.44, blur: 1.5, hideOnMobile: true },
];

function LilyPetalArtwork({ variant, id }: { variant: PetalVariant; id: string }) {
  const gLit = `${id}-lit`;
  const gShade = `${id}-shade`;

  if (variant === "slender") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gLit} x1="8%" y1="6%" x2="90%" y2="94%">
            <stop offset="0%" stopColor="var(--lily-bright)" />
            <stop offset="70%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-throat)" />
          </linearGradient>
          <linearGradient id={gShade} x1="20%" y1="12%" x2="94%" y2="92%">
            <stop offset="0%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-shade)" />
          </linearGradient>
        </defs>
        <path
          d="M51 7 C33 11 19 26 15 47 C15 51 16 54 17.5 55 C28 41 40 24 51 7 Z"
          fill={`url(#${gLit})`}
        />
        <path
          d="M51 7 C49 27 38 47 19.5 55 C18.5 55 18 55 17.5 55 C28 41 40 24 51 7 Z"
          fill={`url(#${gShade})`}
        />
        <path
          d="M51 7 C33 11 19 26 15 47 C15 51 16 54 17.5 55 C38 48 49 28 51 7 Z"
          stroke="var(--lily-stroke)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M50 8 C39 24 28 40 16.8 54.5"
          stroke="var(--lily-vein)"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "broad") {
    return (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gLit} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="var(--lily-bright)" />
            <stop offset="64%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-throat)" />
          </linearGradient>
          <linearGradient id={gShade} x1="22%" y1="14%" x2="92%" y2="90%">
            <stop offset="0%" stopColor="var(--lily-mid)" />
            <stop offset="100%" stopColor="var(--lily-shade)" />
          </linearGradient>
        </defs>
        <path
          d="M32 6 C17 17 12 36 27 54 C29 56 30.8 57 32 57 L32 6 Z"
          fill={`url(#${gLit})`}
        />
        <path
          d="M32 6 C47 17 52 36 37 54 C35 56 33.2 57 32 57 L32 6 Z"
          fill={`url(#${gShade})`}
        />
        <path
          d="M32 6 C17 17 12 36 27 54 C29 56 30.8 57 32 57 C33.2 57 35 56 37 54 C52 36 47 17 32 6 Z"
          stroke="var(--lily-stroke)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M32 8 C32 24 32 41 32 56.5"
          stroke="var(--lily-vein)"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Graceful curved Lilium tepal
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gLit} x1="10%" y1="8%" x2="90%" y2="92%">
          <stop offset="0%" stopColor="var(--lily-bright)" />
          <stop offset="68%" stopColor="var(--lily-mid)" />
          <stop offset="100%" stopColor="var(--lily-throat)" />
        </linearGradient>
        <linearGradient id={gShade} x1="18%" y1="10%" x2="92%" y2="92%">
          <stop offset="0%" stopColor="var(--lily-mid)" />
          <stop offset="100%" stopColor="var(--lily-shade)" />
        </linearGradient>
      </defs>
      <path
        d="M49 9 C31 11 16 25 14 45 C14 50 15.5 53 17.5 54 C28 40 39 25 49 9 Z"
        fill={`url(#${gLit})`}
      />
      <path
        d="M49 9 C49 28 38 48 19.5 54 C18.6 54 18 54 17.5 54 C28 40 39 25 49 9 Z"
        fill={`url(#${gShade})`}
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

function WindPetalsLayer() {
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let width = window.innerWidth;
    let height = window.innerHeight;
    let hidden = document.hidden;
    let lastScrollY = window.scrollY;
    let scrollGust = 0;

    const state: PetalPhysics[] = PETAL_SPECS.map((spec, index) => {
      const slotX = ((index + 0.35) / PETAL_SPECS.length) * width;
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
        rotSpeedX: (14 + Math.random() * 24) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedY: (18 + Math.random() * 26) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedZ: (8 + Math.random() * 18) * (Math.random() > 0.5 ? 1 : -1),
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

      for (let i = 0; i < PETAL_SPECS.length; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const spec = PETAL_SPECS[i];
        const item = state[i];

        const flutterX = Math.sin(t * item.swayFreq + item.phase) * item.swayAmp;
        const flutterY = Math.cos(t * item.swayFreq * 1.4 + item.phase) * 6.5;

        item.x += (totalWind * spec.depth + flutterX * 0.6) * dt;
        item.y += (item.fallSpeed + flutterY * 0.5 + Math.abs(scrollGust) * 0.12 * spec.depth) * dt;

        const gustSpin = 1 + Math.min(Math.abs(totalWind) / 72, 1.35);
        item.rotX += item.rotSpeedX * gustSpin * dt;
        item.rotY += item.rotSpeedY * gustSpin * dt;
        item.rotZ += item.rotSpeedZ * gustSpin * dt;

        const margin = 80;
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
      {PETAL_SPECS.map((spec, index) => (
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
            <LilyPetalArtwork variant={spec.variant} id={spec.id} />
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
      <WindPetalsLayer />
    </div>
  );
}
