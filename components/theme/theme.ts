"use client";

import { useSyncExternalStore } from "react";

// 主题：light / dark 写在 <html data-theme> 上，system 时去掉这个属性，由 prefers-color-scheme 决定。
// 首屏由 layout 里的内联脚本（lib/theme-script.ts）提前设置，避免闪烁。
export type Theme = "light" | "dark" | "system";
const KEY = "theme";
const listeners = new Set<() => void>();

function getSnapshot(): Theme {
  const t = document.documentElement.dataset.theme;
  return t === "light" || t === "dark" ? t : "system";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;
  try {
    if (theme === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {}
  listeners.forEach((l) => l());
  // 给不走 React 状态的地方（如 Mermaid 重新渲染）一个通知。
  window.dispatchEvent(new Event("themechange"));
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getSnapshot, () => "system");
}

// 当前实际是否为深色（考虑了 system）。
export function isDark() {
  const t = document.documentElement.dataset.theme;
  return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}
