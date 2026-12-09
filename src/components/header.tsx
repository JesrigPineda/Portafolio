"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import jesrigAvatar from "@/img/Jesrig.jpg";
import { navItems, siteContent } from "@/data/site";
import { openCommandPalette } from "@/components/command-palette";
import { useLanguage } from "@/components/language-provider";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const { language, theme, toggleLanguage, toggleTheme } = useLanguage();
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
          <Link href="/" className="brand" aria-label={`${copy.home} — Jesrig Pineda`} onClick={() => setIsOpen(false)}>
            <Image
              src={jesrigAvatar}
              alt=""
              className="brand-avatar"
              sizes="32px"
              priority
            />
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
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="control-button cmdk-trigger"
              onClick={openCommandPalette}
              aria-label={siteContent[language].commandPalette.label}
              title="⌘K / Ctrl+K"
            >
              <span aria-hidden="true">⌘K</span>
            </button>
            <button type="button" className="control-button language-button" onClick={toggleLanguage}>
              <span aria-hidden="true">{language === "es" ? "EN" : "ES"}</span>
              <span className="sr-only">
                {language === "es" ? "Switch to English" : "Cambiar a español"}
              </span>
            </button>
            <button
              type="button"
              className="control-button theme-button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? copy.themeLight : copy.themeDark}
            >
              <span className="theme-glyph" aria-hidden="true">
                {theme === "dark" ? "☼" : "◐"}
              </span>
            </button>
            <button
              type="button"
              className="menu-button"
              ref={menuButtonRef}
              aria-label={isOpen ? copy.close : copy.menu}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((current) => !current)}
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
