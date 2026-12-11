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

type LeafVariant = "eucalyptus" | "olive" | "willow" | "maple-soft";

type LeafSpec = {
  id: string;
  variant: LeafVariant;
  size: number;
  depth: number; // 0.45 (far) .. 1.0 (near)
  opacity: number;
  blur?: number;
  hideOnMobile?: boolean;
};

type LeafPhysics = {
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

const LEAF_SPECS: LeafSpec[] = [
  { id: "leaf-1", variant: "eucalyptus", size: 42, depth: 1.0, opacity: 0.76 },
  { id: "leaf-2", variant: "olive", size: 34, depth: 0.85, opacity: 0.66 },
  { id: "leaf-3", variant: "willow", size: 38, depth: 0.92, opacity: 0.7 },
  { id: "leaf-4", variant: "maple-soft", size: 30, depth: 0.62, opacity: 0.46, blur: 1.1 },
  { id: "leaf-5", variant: "eucalyptus", size: 28, depth: 0.55, opacity: 0.42, blur: 1.3, hideOnMobile: true },
  { id: "leaf-6", variant: "olive", size: 40, depth: 0.95, opacity: 0.72, hideOnMobile: true },
  { id: "leaf-7", variant: "willow", size: 32, depth: 0.72, opacity: 0.54, hideOnMobile: true },
  { id: "leaf-8", variant: "maple-soft", size: 26, depth: 0.48, opacity: 0.38, blur: 1.5, hideOnMobile: true },
];

function LeafArtwork({ variant, id }: { variant: LeafVariant; id: string }) {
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
        <path
          d="M32 6 C18 18 14 36 28 54 C30 56 31.5 57 32 57 L32 6 Z"
          fill={`url(#${gradLeft})`}
        />
        <path
          d="M32 6 C46 18 50 36 36 54 C34 56 32.5 57 32 57 L32 6 Z"
          fill={`url(#${gradRight})`}
        />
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

function WindLeavesLayer() {
  const leafRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let width = window.innerWidth;
    let height = window.innerHeight;
    let hidden = document.hidden;
    let lastScrollY = window.scrollY;
    let scrollGust = 0;

    // Distribute leaves naturally across the viewport so the scene feels alive immediately
    const state: LeafPhysics[] = LEAF_SPECS.map((spec, index) => {
      const slotX = ((index + 0.35) / LEAF_SPECS.length) * width;
      return {
        x: (slotX + (Math.random() - 0.5) * 140 + width) % width,
        y: Math.random() * height,
        fallSpeed: (17 + Math.random() * 14) * spec.depth,
        swayAmp: 14 + Math.random() * 18,
        swayFreq: 0.55 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        rotX: Math.random() * 360,
        rotY: Math.random() * 360,
        rotZ: Math.random() * 360,
        rotSpeedX: (14 + Math.random() * 24) * (Math.random() > 0.5 ? 1 : -1),
        rotSpeedY: (18 + Math.random() * 28) * (Math.random() > 0.5 ? 1 : -1),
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
      // Inject a gentle wind gust proportional to scroll momentum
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

      // Layered natural wind gusts (calm drift punctuated by sweeping MGS3-like breeze)
      const baseWind =
        20 +
        Math.sin(t * 0.24) * 18 +
        Math.sin(t * 0.63 + 1.3) * 11 +
        Math.max(0, Math.sin(t * 0.14 - 0.6)) * 26;

      // Smoothly damp scroll-induced gust
      scrollGust *= Math.pow(0.08, dt);

      const totalWind = baseWind + scrollGust;

      for (let i = 0; i < LEAF_SPECS.length; i += 1) {
        const el = leafRefs.current[i];
        if (!el) continue;

        const spec = LEAF_SPECS[i];
        const leaf = state[i];

        // Natural fluttering descent + horizontal wind sweep
        const flutterX = Math.sin(t * leaf.swayFreq + leaf.phase) * leaf.swayAmp;
        const flutterY = Math.cos(t * leaf.swayFreq * 1.4 + leaf.phase) * 7;

        leaf.x += (totalWind * spec.depth + flutterX * 0.6) * dt;
        leaf.y += (leaf.fallSpeed + flutterY * 0.5 + Math.abs(scrollGust) * 0.12 * spec.depth) * dt;

        // 3D tumbling accelerates gently during stronger gusts
        const gustSpin = 1 + Math.min(Math.abs(totalWind) / 70, 1.4);
        leaf.rotX += leaf.rotSpeedX * gustSpin * dt;
        leaf.rotY += leaf.rotSpeedY * gustSpin * dt;
        leaf.rotZ += leaf.rotSpeedZ * gustSpin * dt;

        const margin = 76;
        // Seamless wrap around viewport edges so leaves drift endlessly from top or upwind left
        if (leaf.y > height + margin) {
          leaf.y = -margin;
          leaf.x = Math.random() * (width + margin) - margin * 0.5;
        } else if (leaf.y < -margin * 1.4) {
          leaf.y = height + margin * 0.6;
        }

        if (leaf.x > width + margin) {
          leaf.x = -margin;
          leaf.y = Math.random() * height * 0.85;
        } else if (leaf.x < -margin * 1.4) {
          leaf.x = width + margin * 0.6;
        }

        el.style.transform = `translate3d(${leaf.x.toFixed(1)}px, ${leaf.y.toFixed(1)}px, 0) rotateX(${leaf.rotX.toFixed(1)}deg) rotateY(${leaf.rotY.toFixed(1)}deg) rotateZ(${leaf.rotZ.toFixed(1)}deg)`;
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
      {LEAF_SPECS.map((spec, index) => (
        <div
          key={spec.id}
          ref={(node) => {
            leafRefs.current[index] = node;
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
            <LeafArtwork variant={spec.variant} id={spec.id} />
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

    // Gentle initial raindrops shortly after load
    timers.push(window.setTimeout(spawnRandomRaindrop, 650));
    timers.push(window.setTimeout(spawnRandomRaindrop, 1450));

    const scheduleNextDrop = () => {
      const delay = 850 + Math.random() * 1300;
      nextDropTimer = window.setTimeout(() => {
        if (!hidden) {
          spawnRandomRaindrop();
          // Occasional natural double-drop like soft rain on a still lake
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

        // Tiny droplet contact point in first 150ms
        if (elapsed < 150) {
          const dotAlpha = (1 - elapsed / 150) * baseAlpha * 1.45;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, 1.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${dotAlpha.toFixed(4)})`;
          ctx.fill();
        }

        // Concentric water rings with natural ease-out expansion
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
      <WindLeavesLayer />
    </div>
  );
}
