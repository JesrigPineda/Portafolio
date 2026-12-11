"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { links, navItems, siteContent } from "@/data/site";
import { openCommandPalette } from "@/components/command-palette";
import { ArrowUpRightIcon, VolumeOffIcon, VolumeOnIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { replayIntroSequence } from "@/components/motion-primitives";
import { useSound } from "@/components/sound-provider";

function getMexicoTime() {
  return new Intl.DateTimeFormat("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Mexico_City",
  }).format(new Date());
}

export function Footer() {
  const { language } = useLanguage();
  const { soundEnabled, toggleSound, playTap } = useSound();
  const [localTime, setLocalTime] = useState<string>("");
  const copy = siteContent[language].footer;
  const headerCopy = siteContent[language].header;
  const items = navItems[language];

  useEffect(() => {
    const update = () => setLocalTime(getMexicoTime());
    const frame = window.requestAnimationFrame(update);
    const interval = window.setInterval(update, 60000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-primary">
          <p className="footer-brand">© {new Date().getFullYear()} Jesrig Pineda</p>
          <p className="footer-tagline">{copy.tagline}</p>
        </div>

        <nav className="footer-nav" aria-label={language === "es" ? "Enlaces del pie" : "Footer links"}>
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="footer-link">
              {item.label}
            </Link>
          ))}
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link" onClick={playTap}>
            LinkedIn <ArrowUpRightIcon width={13} height={13} />
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="footer-link" onClick={playTap}>
            GitHub <ArrowUpRightIcon width={13} height={13} />
          </a>
        </nav>
      </div>

      <div className="footer-bottom">
        <p className="footer-time" aria-label={localTime ? `${copy.localTimeLabel} ${localTime}` : undefined}>
          {localTime ? `${copy.localTimeLabel} · ${localTime} CST` : copy.localTimeLabel}
        </p>

        <div className="footer-controls" role="group" aria-label={language === "es" ? "Controles del sitio" : "Site controls"}>
          <button
            type="button"
            className={soundEnabled ? "footer-link footer-action is-active" : "footer-link footer-action"}
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? headerCopy.soundOff : headerCopy.soundOn}
            title={soundEnabled ? headerCopy.soundOff : headerCopy.soundOn}
          >
            {soundEnabled ? <VolumeOnIcon width={14} height={14} /> : <VolumeOffIcon width={14} height={14} />}
            <span>{copy.sound}</span>
          </button>
          <button
            type="button"
            className="footer-link footer-action"
            onClick={() => {
              playTap();
              openCommandPalette();
            }}
            aria-label={language === "es" ? "Abrir paleta de comandos" : "Open command palette"}
          >
            ⌘K
          </button>
          <button
            type="button"
            className="footer-link footer-action"
            onClick={() => {
              playTap();
              replayIntroSequence();
            }}
          >
            {copy.replayIntro}
          </button>
        </div>
      </div>
    </footer>
  );
}
