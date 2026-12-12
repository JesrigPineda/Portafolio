"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { links, siteContent } from "@/data/site";
import { getAllProjects } from "../../content/projects";
import { CommandIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { replayIntroSequence } from "@/components/motion-primitives";
import { useSound } from "@/components/sound-provider";

export const OPEN_COMMAND_PALETTE_EVENT = "jesrig:open-cmdk";

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT));
  }
}

type CommandItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  run: () => void;
};

export function CommandPalette() {
  const router = useRouter();
  const { language, theme, toggleLanguage, toggleTheme } = useLanguage();
  const { soundEnabled, toggleSound, playTap, playToggle, playThemeSwitch } = useSound();
  const copy = siteContent[language].commandPalette;
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const projects = getAllProjects();
    const go = (href: string) => {
      playTap();
      close();
      router.push(href);
    };
    const openExternal = (url: string) => {
      playTap();
      close();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      { id: "home", group: copy.groups.pages, label: copy.items.home, hint: "/", keywords: "home inicio start", run: () => go("/") },
      { id: "projects", group: copy.groups.pages, label: copy.items.projects, hint: "/projects", keywords: "projects proyectos work trabajo", run: () => go("/projects") },
      { id: "experience", group: copy.groups.pages, label: copy.items.experience, hint: "/experience", keywords: "experience experiencia alxedo aws stack cv", run: () => go("/experience") },
      { id: "about", group: copy.groups.pages, label: copy.items.about, hint: "/about", keywords: "about sobre mi principios principles", run: () => go("/about") },
      { id: "articles", group: copy.groups.pages, label: copy.items.articles, hint: "/articles", keywords: "articles articulos notes notas writing blog", run: () => go("/articles") },
      { id: "contact", group: copy.groups.pages, label: copy.items.contact, hint: "/contact", keywords: "contact contacto remote remoto", run: () => go("/contact") },
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        group: copy.groups.projects,
        label: project.title,
        hint: project.category[language],
        keywords: `${project.title} ${project.technologies.join(" ")} ${project.category[language]}`,
        run: () => go(`/projects/${project.slug}`),
      })),
      {
        id: "action-sound",
        group: copy.groups.actions,
        label: soundEnabled ? copy.items.soundOff : copy.items.soundOn,
        hint: soundEnabled ? "OFF" : "ON",
        keywords: "sound sonido audio mute unmute",
        run: () => {
          toggleSound();
          close();
        },
      },
      {
        id: "action-lang",
        group: copy.groups.actions,
        label: copy.items.toggleLanguage,
        hint: language === "es" ? "EN" : "ES",
        keywords: "language idioma english español switch",
        run: () => {
          playToggle(language === "es");
          toggleLanguage();
          close();
        },
      },
      {
        id: "action-theme",
        group: copy.groups.actions,
        label: theme === "dark" ? copy.items.lightMode : copy.items.darkMode,
        hint: theme === "dark" ? "Light" : "Dark",
        keywords: "theme tema dark light oscuro claro",
        run: () => {
          const nextTheme = theme === "dark" ? "light" : "dark";
          playThemeSwitch(nextTheme);
          close();
          toggleTheme();
        },
      },
      {
        id: "action-intro",
        group: copy.groups.actions,
        label: copy.items.replayIntro,
        hint: "Intro",
        keywords: "intro animation animacion hola replay repetir",
        run: () => {
          playTap();
          close();
          replayIntroSequence();
        },
      },
      {
        id: "action-linkedin",
        group: copy.groups.actions,
        label: "LinkedIn",
        hint: "↗",
        keywords: "linkedin profile social contact",
        run: () => openExternal(links.linkedin),
      },
      {
        id: "action-github",
        group: copy.groups.actions,
        label: "GitHub",
        hint: "↗",
        keywords: "github code repositorios",
        run: () => openExternal(links.github),
      },
    ];
  }, [copy, language, theme, soundEnabled, router, close, toggleLanguage, toggleTheme, toggleSound, playTap, playToggle, playThemeSwitch]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    const onGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    const onCustomOpen = () => setIsOpen(true);

    window.addEventListener("keydown", onGlobalKey);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onGlobalKey);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].run();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="cmdk-backdrop" role="presentation" onClick={close}>
      <div
        className="cmdk-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={copy.label}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cmdk-search-row">
          <span className="cmdk-search-icon" aria-hidden="true">
            <CommandIcon width={15} height={15} />
          </span>
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
          />
          <button type="button" className="cmdk-esc" onClick={close}>
            ESC
          </button>
        </div>

        <div className="cmdk-list" role="listbox" aria-label={copy.label}>
          {filtered.length === 0 ? (
            <p className="cmdk-empty">{copy.empty}</p>
          ) : (
            filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                className={index === activeIndex ? "cmdk-item is-active" : "cmdk-item"}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={item.run}
              >
                <span className="cmdk-item-main">
                  <span className="cmdk-item-group">{item.group}</span>
                  <span className="cmdk-item-label">{item.label}</span>
                </span>
                {item.hint && <span className="cmdk-item-hint">{item.hint}</span>}
              </button>
            ))
          )}
        </div>

        <div className="cmdk-footer" aria-hidden="true">
          <span>↑↓ {copy.hintMove}</span>
          <span>↵ {copy.hintSelect}</span>
          <span>ESC {copy.hintClose}</span>
        </div>
      </div>
    </div>
  );
}
