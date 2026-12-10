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

// 右上角「…」：弹出小窗，切换界面语言和主题（明亮 / 暗黑 / 跟随系统）。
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

  const heading = "px-3 pb-1.5 pt-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted";

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("settings.open")}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="neu-raised-sm neu-press flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-accent"
      >
        <DotsThree size={22} weight="bold" />
      </button>

      {open && (
        <div role="dialog" aria-label={t("settings.open")} className="neu-raised absolute right-0 top-full z-50 mt-3 w-60 rounded-[22px] p-2">
          {/* 手机上头部放不下搜索按钮，入口放在这里 */}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new Event("open-search"));
            }}
            className="mb-1 flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-[15px] text-ink transition-colors hover:bg-well sm:hidden"
          >
            <MagnifyingGlass size={18} weight="bold" className="text-muted" />
            {t("search.label")}
          </button>
          <p className={heading}>{t("settings.theme")}</p>
          <div role="radiogroup" aria-label={t("settings.theme")} className="neu-inset grid grid-cols-3 gap-1 rounded-2xl p-1">
            {themes.map(({ value, icon: Icon, key }) => {
              const active = theme === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(value)}
                  className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[12px] font-medium transition-colors ${
                    active ? "bg-well text-accent ring-1 ring-edge" : "text-muted hover:text-ink-strong"
                  }`}
                >
                  <Icon size={18} weight="bold" />
                  {t(key)}
                </button>
              );
            })}
          </div>

          <p className={`${heading} mt-2`}>{t("settings.language")}</p>
          <div role="radiogroup" aria-label={t("settings.language")}>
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
                  className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-3 text-left text-[15px] transition-colors hover:bg-well ${
                    active ? "text-accent" : "text-ink"
                  }`}
                >
                  {localeNames[l]}
                  {active && <Check size={16} weight="bold" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
