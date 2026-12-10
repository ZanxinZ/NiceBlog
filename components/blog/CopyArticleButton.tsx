"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CircleNotch, Copy, FileArchive, TextAlignLeft, X } from "@phosphor-icons/react";
import { basePath, withBase } from "@/lib/base";
import { writeClipboard } from "@/lib/clipboard";
import type { ExportBundle } from "@/lib/export";
import { zip } from "@/lib/zip";
import { useT } from "@/components/i18n/locale";

type Status = "idle" | "working" | "done" | "failed";

export default function CopyArticleButton({ bundle }: { bundle: ExportBundle }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [copy, setCopy] = useState<Status>("idle");
  const [exp, setExp] = useState<Status>("idle");
  const ref = useRef<HTMLDivElement>(null);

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

  function settle(set: (s: Status) => void, ok: boolean) {
    set(ok ? "done" : "failed");
    setTimeout(() => {
      set("idle");
      if (ok) setOpen(false);
    }, 1400);
  }

  async function copyText() {
    const origin = window.location.origin + basePath;
    const text = bundle.text.replace(/\]\(\/(?!\/)/g, `](${origin}/`);
    settle(setCopy, await writeClipboard(text));
  }

  async function exportFiles() {
    if (exp === "working") return;
    setExp("working");
    try {
      const enc = new TextEncoder();
      const entries = await Promise.all(
        bundle.files.map(async (f) => {
          if ("text" in f) return { path: f.path, data: enc.encode(f.text) };
          const res = await fetch(withBase(f.url));
          if (!res.ok) throw new Error(`${res.status} ${f.url}`);
          return { path: f.path, data: new Uint8Array(await res.arrayBuffer()) };
        }),
      );
      const url = URL.createObjectURL(zip(entries));
      const a = document.createElement("a");
      a.href = url;
      a.download = `${bundle.name}.zip`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      settle(setExp, true);
    } catch (err) {
      console.error("导出失败", err);
      settle(setExp, false);
    }
  }

  const item =
    "flex h-9 w-full items-center gap-2.5 rounded px-3 text-left text-[13px] font-medium text-ink transition-colors hover:bg-well-hover";
  const icon = (s: Status, Idle: typeof Copy) =>
    s === "working" ? (
      <CircleNotch size={15} weight="bold" className="animate-spin text-muted" />
    ) : s === "done" ? (
      <Check size={15} weight="bold" className="text-accent" />
    ) : s === "failed" ? (
      <X size={15} weight="bold" className="text-red-fg" />
    ) : (
      <Idle size={15} weight="bold" className="text-muted" />
    );

  return (
    <div ref={ref} data-pagefind-ignore className="relative shrink-0 print:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("post.copyAll")}
        aria-haspopup="menu"
        aria-expanded={open}
        className="surface flex h-9 items-center gap-2 rounded-md px-3 text-[13px] font-medium text-muted transition-colors hover:border-muted/70 hover:bg-well-hover hover:text-ink-strong"
      >
        <Copy size={15} weight="bold" />
        <span className="hidden sm:inline">{t("post.copyAll")}</span>
      </button>

      {open && (
        <div role="menu" className="surface absolute right-0 top-full z-30 mt-2 w-44 rounded-md p-1 shadow-sm">
          <button type="button" role="menuitem" onClick={copyText} className={item}>
            {icon(copy, TextAlignLeft)}
            {t(copy === "done" ? "common.copied" : copy === "failed" ? "common.copyFailed" : "post.copyText")}
          </button>
          <button type="button" role="menuitem" onClick={exportFiles} disabled={exp === "working"} className={item}>
            {icon(exp, FileArchive)}
            {t(exp === "working" ? "post.exporting" : exp === "done" ? "post.exported" : exp === "failed" ? "post.exportFailed" : "post.export")}
          </button>
        </div>
      )}
    </div>
  );
}
