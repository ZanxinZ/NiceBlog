"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { withBase } from "@/lib/base";

const WIDTH = 380;
const HEIGHT = WIDTH * (10 / 16);
const GAP = 12;
const MARGIN = 16;

export default function HoverPreview({ src, alt = "", children }: { src?: string; alt?: string; children: React.ReactNode }) {
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useEffect(() => {
    if (!pos) return;
    const hide = () => setPos(null);
    window.addEventListener("scroll", hide, { passive: true, once: true });
    return () => window.removeEventListener("scroll", hide);
  }, [pos]);

  if (!src) return <>{children}</>;

  function show(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const right = r.right + GAP;
    const left = right + WIDTH + MARGIN <= window.innerWidth ? right : Math.max(MARGIN, r.left - GAP - WIDTH);
    const top = Math.min(Math.max(MARGIN, r.top + r.height / 2 - HEIGHT / 2), window.innerHeight - HEIGHT - MARGIN);
    setPos({ left, top });
  }

  return (
    <div onPointerEnter={show} onPointerLeave={() => setPos(null)} className="shrink-0">
      {children}
      {pos &&
        createPortal(
          <div
            aria-hidden
            className="hover-preview pointer-events-none fixed z-50 overflow-hidden rounded-lg shadow-lg"
            style={{ left: pos.left, top: pos.top, width: WIDTH }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase(src)} alt={alt} className="aspect-[16/10] w-full object-cover" />
          </div>,
          document.body,
        )}
    </div>
  );
}
