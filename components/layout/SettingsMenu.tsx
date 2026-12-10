"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Desktop, DotsThree, MagnifyingGlass, Moon, Sun } from "@phosphor-icons/react";
import { setLocale, useLocale, useT } from "@/components/i18n/locale";
import { setTheme, useTheme, type Theme } from "@/components/theme/theme";
import { localeNames, locales } from "@/lib/i18n";

const themes: { value: Theme; icon: typeof Sun; key: "theme.light" | "theme.dark" | "theme.system" }[] = [
  { value: "light", icon: Sun, key: "theme.light" },
  { value: "dark", icon: Moon, key: "theme.dark" },
  { value: "system", icon: Desktop, key: "theme.system" },
];

export default function SettingsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const theme = useTheme();
  const t = useT();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const heading = "px-2 pb-1.5 pt-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted";

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("settings.open")}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="surface flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:border-muted/70 hover:bg-well-hover hover:text-ink-strong"
      >
        <DotsThree size={20} weight="bold" />
      </button>

      {open && (
        <div role="dialog" aria-label={t("settings.open")} className="surface absolute right-0 top-full z-50 mt-2 w-56 rounded-lg p-2 shadow-lg">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new Event("open-search"));
            }}
            className="mb-1 flex h-9 w-full items-center gap-2.5 rounded px-2 text-left text-[13px] font-medium text-ink transition-colors hover:bg-well-hover sm:hidden"
          >
            <MagnifyingGlass size={15} weight="bold" className="text-muted" />
            {t("search.label")}
          </button>
          <p className={heading}>{t("settings.theme")}</p>
          <div role="radiogroup" aria-label={t("settings.theme")} className="recessed grid grid-cols-3 gap-0.5 rounded-md p-0.5">
            {themes.map(({ value, icon: Icon, key }) => {
              const active = theme === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(value)}
                  className={`flex h-12 flex-col items-center justify-center gap-1 rounded-[4px] px-1 text-[11px] font-medium transition-colors ${
                    active ? "border border-edge bg-surface text-accent-text" : "text-muted hover:text-ink-strong"
                  }`}
                >
                  <Icon size={15} weight="bold" />
                  {t(key)}
                </button>
              );
            })}
          </div>

          <p className={`${heading} mt-2`}>{t("settings.language")}</p>
          <div role="radiogroup" aria-label={t("settings.language")} className="space-y-0.5">
            {locales.map((l) => {
              const active = locale === l;
              return (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  lang={l}
                  onClick={() => setLocale(l)}
                  className={`flex h-9 w-full items-center justify-between gap-3 rounded px-2 text-left text-[13px] transition-colors hover:bg-well-hover ${
                    active ? "font-medium text-accent-text" : "text-ink"
                  }`}
                >
                  {localeNames[l]}
                  {active && <Check size={14} weight="bold" className="text-accent" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
