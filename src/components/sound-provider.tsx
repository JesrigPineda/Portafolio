"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

type SoundContextValue = {
  soundEnabled: boolean;
  toggleSound: () => void;
  playTap: () => void;
  playToggle: (active?: boolean) => void;
  playThemeSwitch: (nextTheme: "light" | "dark") => void;
  playNavigate: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);
const SOUND_STORAGE_KEY = "jesrig-sound";

function getAudioContext(ref: React.MutableRefObject<AudioContext | null>): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ref.current) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ref.current = new AudioCtx();
  }
  if (ref.current.state === "suspended") {
    ref.current.resume().catch(() => {});
  }
  return ref.current;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const prevPathRef = useRef<string>(pathname);

  // Disabled by default; only re-enables if user explicitly enabled it previously.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
        if (stored === "on") {
          setSoundEnabled(true);
        }
      } catch {
        // Ignore storage errors.
      }
      setHasLoaded(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? "on" : "off");
    } catch {
      // Ignore storage errors.
    }
  }, [hasLoaded, soundEnabled]);

  const playTone = useCallback(
    (
      freqStart: number,
      freqEnd: number,
      duration: number,
      peakGain: number,
      delay = 0,
      type: OscillatorType = "sine",
    ) => {
      const ctx = getAudioContext(audioCtxRef);
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 40), now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.015);
    },
    [],
  );

  const playTap = useCallback(() => {
    if (!soundEnabled) return;
    playTone(540, 390, 0.028, 0.032);
  }, [soundEnabled, playTone]);

  const playToggle = useCallback(
    (active = true) => {
      if (!soundEnabled) return;
      if (active) {
        playTone(420, 620, 0.036, 0.034);
      } else {
        playTone(560, 380, 0.036, 0.03);
      }
    },
    [soundEnabled, playTone],
  );

  const playThemeSwitch = useCallback(
    (nextTheme: "light" | "dark") => {
      if (!soundEnabled) return;
      if (nextTheme === "dark") {
        // Warm, calm descending dusk interval
        playTone(460, 350, 0.11, 0.028, 0, "sine");
        playTone(300, 210, 0.17, 0.026, 0.045, "triangle");
      } else {
        // Crisp, airy ascending daylight chime
        playTone(440, 587, 0.095, 0.026, 0, "sine");
        playTone(660, 880, 0.15, 0.022, 0.038, "sine");
      }
    },
    [soundEnabled, playTone],
  );

  const playNavigate = useCallback(() => {
    if (!soundEnabled) return;
    playTone(440, 480, 0.045, 0.025, 0);
    playTone(660, 690, 0.055, 0.02, 0.028);
  }, [soundEnabled, playTone]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((current) => {
      const next = !current;
      if (next) {
        // Play gentle confirmation chime when explicitly enabling sound.
        playTone(460, 660, 0.048, 0.035);
      }
      return next;
    });
  }, [playTone]);

  // Subtle navigation chime on route change (only when user has explicitly enabled sound).
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      playNavigate();
    }
  }, [pathname, playNavigate]);

  const value = useMemo(
    () => ({ soundEnabled, toggleSound, playTap, playToggle, playThemeSwitch, playNavigate }),
    [soundEnabled, toggleSound, playTap, playToggle, playThemeSwitch, playNavigate],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within SoundProvider");
  }
  return context;
}
