"use client";

import { useEffect, useRef, useState } from "react";
import { CaretDown, CaretLeft, ListBullets, PushPin } from "@phosphor-icons/react";
import { useActiveHeading } from "@/components/useActiveHeading";
import type { Heading } from "@/lib/content";
import { useT } from "@/components/i18n/locale";

type Mode = "auto" | "pinned" | "closed";

const STORAGE_KEY = "post-toc-mode";
const SETTLE_MS = 600;

export default function PostToc({ headings }: { headings: Heading[] }) {
  const t = useT();
  const [mode, setMode] = useState<Mode>("auto");
  const [scrolling, setScrolling] = useState(false);
  const [active, select] = useActiveHeading(headings);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "pinned" || saved === "closed") setMode(saved);
    } catch {}
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolling(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setScrolling(false), SETTLE_MS);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer.current);
    };
  }, []);

  function persist(next: Mode) {
    setMode(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }

  const open = mode === "pinned" || (mode === "auto" && !scrolling);

  const links = (
    <ul className="grid gap-0.5">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            onClick={() => select(h.id)}
            aria-current={active === h.id ? "location" : undefined}
            className={`flex min-h-8 items-center rounded py-1 pr-2.5 text-[13px] leading-snug transition-colors ${h.depth === 3 ? "pl-5" : "pl-2.5"} ${
              active === h.id
                ? "border-l-2 border-accent bg-accent-soft font-medium text-accent-text"
                : "text-muted hover:bg-well-hover hover:text-ink-strong"
            }`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <details className="surface group mb-5 rounded-lg lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-ink-strong">
          {t("toc.title")}
          <CaretDown size={14} weight="bold" className="text-muted transition-transform group-open:rotate-180" />
        </summary>
        <nav className="border-t border-edge p-2.5">{links}</nav>
      </details>

      <nav
        aria-label={t("toc.post")}
        aria-hidden={!open}
        inert={!open}
        className={`surface fixed left-4 top-[72px] z-30 hidden max-h-[calc(100dvh-92px)] w-fit min-w-[12rem] max-w-[16rem] overflow-y-auto rounded-lg p-2 shadow-md transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] lg:block ${
          open ? "translate-x-0 opacity-100" : "pointer-events-none -translate-x-[calc(100%+24px)] opacity-0"
        }`}
      >
        <div className="mb-1 flex items-center justify-between gap-2 border-b border-line pb-1.5 pl-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-muted">{t("toc.title")}</span>
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => persist(mode === "pinned" ? "auto" : "pinned")}
              aria-pressed={mode === "pinned"}
              aria-label={t(mode === "pinned" ? "toc.unpin" : "toc.pin")}
              title={t(mode === "pinned" ? "toc.unpinHint" : "toc.pinHint")}
              className={`flex size-7 items-center justify-center rounded transition-colors hover:bg-well-hover ${
                mode === "pinned" ? "text-accent" : "text-muted hover:text-ink-strong"
              }`}
            >
              <PushPin size={14} weight={mode === "pinned" ? "fill" : "bold"} />
            </button>
            <button
              type="button"
              onClick={() => persist("closed")}
              aria-label={t("toc.collapse")}
              title={t("toc.collapse")}
              className="flex size-7 items-center justify-center rounded text-muted transition-colors hover:bg-well-hover hover:text-ink-strong"
            >
              <CaretLeft size={14} weight="bold" />
            </button>
          </div>
        </div>
        {links}
      </nav>

      <button
        type="button"
        onClick={() => persist("pinned")}
        aria-label={t("toc.expand")}
        title={t("toc.expand")}
        tabIndex={open ? -1 : 0}
        className={`surface fixed left-0 top-[72px] z-30 hidden h-10 w-8 items-center justify-center rounded-r-md border-l-0 text-muted shadow-sm transition-[transform,opacity,color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-well-hover hover:text-accent lg:flex ${
          open ? "pointer-events-none -translate-x-full opacity-0" : "translate-x-0 opacity-100"
        }`}
      >
        <ListBullets size={16} weight="bold" />
      </button>
    </>
  );
}
