"use client";

import { useRef, useState, type ComponentProps } from "react";
import { Check, Copy, X } from "@phosphor-icons/react";
import { writeClipboard } from "@/lib/clipboard";
import { useT } from "@/components/i18n/locale";

type Status = "idle" | "copied" | "failed";

export default function CodeFigure({ children, className = "", ...props }: ComponentProps<"figure">) {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function copy() {
    const text = ref.current?.querySelector("pre code")?.textContent?.replace(/\n$/, "") ?? "";
    const ok = await writeClipboard(text);
    setStatus(ok ? "copied" : "failed");
    window.setTimeout(() => setStatus("idle"), 1600);
  }

  const Icon = status === "copied" ? Check : status === "failed" ? X : Copy;

  return (
    <figure ref={ref} {...props} className={`group relative ${className}`}>
      {children}
      <button
        type="button"
        onClick={copy}
        data-pagefind-ignore
        aria-label={t("code.copy")}
        className={`absolute right-2 top-2 flex h-7 items-center gap-1.5 rounded border border-edge bg-surface px-2 font-mono text-[11px] font-medium opacity-75 transition-[opacity,color,background-color] hover:bg-well-hover hover:opacity-100 focus-visible:opacity-100 group-hover:opacity-100 group-has-[figcaption]:top-[4px] group-has-[figcaption]:h-6 ${
          status === "copied" ? "text-green-fg" : status === "failed" ? "text-red-fg" : "text-muted hover:text-ink-strong"
        }`}
      >
        <Icon size={13} weight="bold" />
        {t(status === "copied" ? "common.copied" : status === "failed" ? "common.copyFailed" : "common.copy")}
      </button>
    </figure>
  );
}
