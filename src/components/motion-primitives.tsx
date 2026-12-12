"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteContent } from "@/data/site";
import { useLanguage } from "@/components/language-provider";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
const INTRO_STORAGE_KEY = "jesrig-intro-seen";
export const REPLAY_INTRO_EVENT = "jesrig:replay-intro";

export function replayIntroSequence() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(REPLAY_INTRO_EVENT));
  }
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export function IntroSequence() {
  const { language } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const words = siteContent[language].intro.words;
  const skipLabel = siteContent[language].intro.skip;

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, []);

  useEffect(() => {
    const onReplay = () => {
      if (prefersReduced) return;
      setWordIndex(0);
      setVisible(true);
    };
    window.addEventListener(REPLAY_INTRO_EVENT, onReplay);

    if (!prefersReduced) {
      let alreadySeen = false;
      try {
        alreadySeen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
      } catch {
        alreadySeen = false;
      }

      if (!alreadySeen) {
        const startFrame = window.requestAnimationFrame(() => {
          setWordIndex(0);
          setVisible(true);
        });
        return () => {
          window.cancelAnimationFrame(startFrame);
          window.removeEventListener(REPLAY_INTRO_EVENT, onReplay);
        };
      }
    }

    return () => window.removeEventListener(REPLAY_INTRO_EVENT, onReplay);
  }, [prefersReduced]);

  useEffect(() => {
    if (!visible) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    // Brisk Dennis Snellenberg-style cadence: linger briefly on first and last word, snappy middle rhythm.
    const stepDelay =
      wordIndex === 0
        ? 340
        : wordIndex === words.length - 1
          ? 300
          : 105;

    const timer = window.setTimeout(() => {
      if (wordIndex < words.length - 1) {
        setWordIndex((prev) => prev + 1);
      } else {
        dismiss();
      }
    }, stepDelay);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, wordIndex, words.length, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          className="intro-curtain"
          role="dialog"
          aria-modal="true"
          aria-label="Intro"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.62, ease: EASE_CURTAIN }}
          onClick={dismiss}
        >
          <m.div
            className="intro-word-wrap"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
          >
            <span className="intro-dot" aria-hidden="true" />
            <span className="intro-word">{words[wordIndex]}</span>
          </m.div>

          <button
            type="button"
            className="intro-skip"
            onClick={(event) => {
              event.stopPropagation();
              dismiss();
            }}
          >
            {skipLabel}
          </button>

          {/* Curved bottom edge that flattens as the curtain lifts */}
          <svg
            className="intro-curve"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <m.path
              initial={{ d: "M0,0 L1440,0 L1440,0 Q720,120 0,0 Z" }}
              exit={{ d: "M0,0 L1440,0 L1440,0 Q720,0 0,0 Z" }}
              transition={{ duration: 0.62, ease: EASE_CURTAIN }}
              fill="currentColor"
            />
          </svg>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const prevPathRef = useRef<string>(pathname);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
  }, [pathname]);

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <m.div
      key={pathname}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
    >
      {children}
    </m.div>
  );
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </m.div>
  );
}

export function ParallaxFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-12, 12]);

  return (
    <div ref={ref} className={className}>
      <m.div className="parallax-inner" style={{ y }}>
        {children}
      </m.div>
    </div>
  );
}

export function Magnetic({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const relY = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setOffset({ x: relX * 5, y: relY * 4 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <m.div
      ref={ref}
      className={`magnetic-wrap ${className}`.trim()}
      animate={prefersReduced ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </m.div>
  );
}

export function ScrollReadingProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <m.div
      className="scroll-reading-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

export function ScrollTimelineRail({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className={`scroll-timeline ${className}`.trim()}>
      <span className="scroll-timeline-track" aria-hidden="true">
        {prefersReduced ? (
          <span className="scroll-timeline-fill scroll-timeline-fill--static" />
        ) : (
          <m.span className="scroll-timeline-fill" style={{ scaleY }} />
        )}
      </span>
      {children}
    </div>
  );
}

export function EditorialHairline({
  delay = 0,
  className = "",
}: {
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`editorial-hairline ${className}`.trim()} aria-hidden="true" />;
  }

  return (
    <m.span
      className={`editorial-hairline ${className}`.trim()}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
    />
  );
}

