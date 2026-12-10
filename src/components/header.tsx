"use client";

import { m } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import jesrigAvatar from "@/img/Jesrig.jpg";
import { navItems, siteContent } from "@/data/site";
import { openCommandPalette } from "@/components/command-palette";
import { CommandIcon, MoonIcon, SunIcon, VolumeOffIcon, VolumeOnIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { useSound } from "@/components/sound-provider";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const { language, theme, toggleLanguage, toggleTheme } = useLanguage();
  const { soundEnabled, toggleSound, playTap, playToggle } = useSound();
  const items = navItems[language];
  const copy = siteContent[language].header;

  const isRouteActive = (href: string) =>
    href === "/projects" ? pathname === "/projects" || pathname.startsWith("/projects/") : pathname === href;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        if (mobileNavRef.current?.contains(document.activeElement)) {
          menuButtonRef.current?.focus();
        }
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <a href="#content" className="skip-link">
        {copy.skip}
      </a>

      <header className={isScrolled ? "site-header is-scrolled" : "site-header"}>
        <nav className="nav-shell" aria-label={language === "es" ? "Navegación principal" : "Main navigation"}>
          <Link
            href="/"
            className="brand"
            aria-label={`${copy.home} — Jesrig Pineda`}
            onClick={() => {
              playTap();
              setIsOpen(false);
            }}
          >
            <Image src={jesrigAvatar} alt="" className="brand-avatar" sizes="32px" priority />
            <span>Jesrig Pineda</span>
          </Link>

          <div className="desktop-nav">
            {items.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "nav-link is-active" : "nav-link"}
                  aria-current={active ? "page" : undefined}
                >
                  {active && (
                    <m.span
                      layoutId="nav-active-pill"
                      className="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="nav-link-label">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="control-button cmdk-trigger"
              onClick={() => {
                playTap();
                openCommandPalette();
              }}
              aria-label={siteContent[language].commandPalette.label}
              title="⌘K / Ctrl+K"
            >
              <CommandIcon width={14} height={14} />
              <span aria-hidden="true">K</span>
            </button>
            <button
              type="button"
              className={soundEnabled ? "control-button is-active" : "control-button"}
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? copy.soundOff : copy.soundOn}
              title={soundEnabled ? copy.soundOff : copy.soundOn}
            >
              {soundEnabled ? <VolumeOnIcon /> : <VolumeOffIcon />}
            </button>
            <button
              type="button"
              className="control-button language-button"
              onClick={() => {
                playToggle(language === "es");
                toggleLanguage();
              }}
            >
              <span aria-hidden="true">{language === "es" ? "EN" : "ES"}</span>
              <span className="sr-only">
                {language === "es" ? "Switch to English" : "Cambiar a español"}
              </span>
            </button>
            <button
              type="button"
              className="control-button theme-button"
              onClick={() => {
                playToggle(theme === "light");
                toggleTheme();
              }}
              aria-label={theme === "dark" ? copy.themeLight : copy.themeDark}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              type="button"
              className="menu-button"
              ref={menuButtonRef}
              aria-label={isOpen ? copy.close : copy.menu}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                playToggle(!isOpen);
                setIsOpen((current) => !current);
              }}
            >
              <span aria-hidden="true">{isOpen ? copy.close : copy.menu}</span>
              <span className={isOpen ? "menu-icon is-open" : "menu-icon"} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </nav>

        <div
          id="mobile-navigation"
          ref={mobileNavRef}
          className={isOpen ? "mobile-nav is-open" : "mobile-nav"}
          inert={!isOpen}
        >
          <div className="mobile-nav-inner">
            {items.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "mobile-nav-link is-active" : "mobile-nav-link"}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
}
