"use client";

import { useEffect, useRef, useState } from "react";
import { Check, FilePdf, LinkSimple, ShareNetwork } from "@phosphor-icons/react";
import { useT } from "@/components/i18n/locale";

export default function ShareButton() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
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

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 1200);
    } catch {
      setOpen(false);
    }
  }

  function savePdf() {
    setOpen(false);
    requestAnimationFrame(() => window.print());
  }

  const item =
    "flex h-9 w-full items-center gap-2.5 rounded px-3 text-left text-[13px] font-medium text-ink transition-colors hover:bg-well-hover";

  return (
    <div ref={ref} className="relative shrink-0 print:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("share.label")}
        aria-haspopup="menu"
        aria-expanded={open}
        className="surface flex h-9 items-center gap-2 rounded-md px-3 text-[13px] font-medium text-muted transition-colors hover:border-muted/70 hover:bg-well-hover hover:text-ink-strong"
      >
        <ShareNetwork size={15} weight="bold" />
        <span className="hidden sm:inline">{t("share.label")}</span>
      </button>

      {open && (
        <div role="menu" className="surface absolute right-0 top-full z-30 mt-2 w-44 rounded-md p-1 shadow-sm">
          <button type="button" role="menuitem" onClick={copyLink} className={item}>
            {copied ? <Check size={15} weight="bold" className="text-accent" /> : <LinkSimple size={15} weight="bold" className="text-muted" />}
            {t(copied ? "common.copied" : "share.copyLink")}
          </button>
          <button type="button" role="menuitem" onClick={savePdf} className={item}>
            <FilePdf size={15} weight="bold" className="text-muted" />
            {t("share.pdf")}
          </button>
        </div>
      )}
    </div>
  );
}
