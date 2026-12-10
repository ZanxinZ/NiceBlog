"use client";

import { Fragment, useCallback, useSyncExternalStore } from "react";
import { defaultLocale, isLocale, matchLocale, message, type Locale, type MessageKey } from "@/lib/i18n";

// 当前语言：存在 localStorage 里，没有选过时按浏览器语言猜。
// 静态导出的 HTML 一律按默认语言（简体中文）渲染，水合后再切到用户的语言，所以服务端组件里也能直接用 <T />。
const KEY = "locale";
const listeners = new Set<() => void>();

function read(): Locale {
  try {
    const saved = localStorage.getItem(KEY);
    if (isLocale(saved)) return saved;
  } catch {}
  return matchLocale(navigator.languages ?? [navigator.language]);
}

let current: Locale | null = null;

function getSnapshot(): Locale {
  if (current === null) {
    current = read();
    document.documentElement.lang = current;
  }
  return current;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setLocale(locale: Locale) {
  current = locale;
  document.documentElement.lang = locale;
  try {
    localStorage.setItem(KEY, locale);
  } catch {}
  listeners.forEach((l) => l());
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, () => defaultLocale);
}

type Vars = Record<string, React.ReactNode>;

function fill(text: string, vars?: Vars): React.ReactNode {
  if (!vars) return text;
  const parts = text.split(/\{(\w+)\}/);
  if (parts.every((p, i) => i % 2 === 0 || typeof vars[p] !== "object")) {
    return parts.map((p, i) => (i % 2 ? String(vars[p] ?? "") : p)).join("");
  }
  return parts.map((p, i) => <Fragment key={i}>{i % 2 ? vars[p] : p}</Fragment>);
}

// 用于属性（aria-label、placeholder 等）：只接受字符串变量。
export function useT() {
  const locale = useLocale();
  return useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => fill(message(locale, key), vars) as string,
    [locale],
  );
}

// 用于正文里的文案：服务端组件也可以直接渲染 <T k="…" />。
export function T({ k, vars }: { k: MessageKey; vars?: Vars }) {
  const locale = useLocale();
  return <>{fill(message(locale, k), vars)}</>;
}
