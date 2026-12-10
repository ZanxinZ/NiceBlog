"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Pill = { x: number; w: number; visible: boolean };

const DRAG_THRESHOLD = 4;

// 精密分段导航控件：微凹线框导轨 + 利落滑块 + 工程橙指示点。
export default function SegmentedNav({
  items,
  activeIndex,
  label,
  className = "",
}: {
  items: { href: string; label: string }[];
  activeIndex: number;
  label?: string;
  className?: string;
}) {
  const router = useRouter();
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pill, setPill] = useState<Pill>({ x: 0, w: 0, visible: false });
  const [armed, setArmed] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const drag = useRef<{ id: number; startX: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  function place(i: number) {
    const el = itemRefs.current[i];
    setPill((prev) => (el ? { x: el.offsetLeft, w: el.offsetWidth, visible: true } : { ...prev, visible: false }));
  }

  useLayoutEffect(() => {
    setPendingIndex(null);
    const measure = () => place(activeIndex);
    measure();
    const ro = new ResizeObserver(measure);
    if (navRef.current) ro.observe(navRef.current);
    return () => ro.disconnect();
  }, [activeIndex]);

  useEffect(() => {
    if (!pill.visible) {
      setArmed(false);
      return;
    }
    const id = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(id);
  }, [pill.visible]);

  function nearest(x: number) {
    let best = 0;
    let bestDist = Infinity;
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - x);
      if (d < bestDist) [best, bestDist] = [i, d];
    });
    return best;
  }

  function localX(e: React.PointerEvent) {
    return e.clientX - (navRef.current?.getBoundingClientRect().left ?? 0);
  }

  function onPointerDown(e: React.PointerEvent<HTMLElement>) {
    if (e.button !== 0 || !e.isPrimary) return;
    drag.current = { id: e.pointerId, startX: e.clientX, moved: false };
  }

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.startX) < DRAG_THRESHOLD) return;
      d.moved = true;
      navRef.current?.setPointerCapture(e.pointerId);
    }
    const first = itemRefs.current[0];
    const last = itemRefs.current[items.length - 1];
    if (!first || !last) return;
    const x = localX(e);
    const i = nearest(x);
    const w = itemRefs.current[i]?.offsetWidth ?? pill.w;
    const left = Math.min(Math.max(x - w / 2, first.offsetLeft), last.offsetLeft + last.offsetWidth - w);
    setPill({ x: left, w, visible: true });
    setDragIndex(i);
  }

  function endDrag(e: React.PointerEvent<HTMLElement>, commit: boolean) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) return;
    suppressClick.current = true;
    setTimeout(() => (suppressClick.current = false), 0);
    const target = commit ? nearest(localX(e)) : activeIndex;
    setDragIndex(null);
    place(target);
    if (commit && target !== activeIndex) {
      setPendingIndex(target);
      router.push(items[target].href);
    }
  }

  const dragging = dragIndex !== null;
  const shownIndex = dragIndex ?? pendingIndex ?? activeIndex;

  return (
    <nav
      ref={navRef}
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => endDrag(e, true)}
      onPointerCancel={(e) => endDrag(e, false)}
      onClickCapture={(e) => {
        if (suppressClick.current) e.preventDefault();
      }}
      className={`recessed relative inline-flex touch-pan-y select-none items-center gap-0.5 rounded-md p-0.5 ${className}`}
    >
      <span
        aria-hidden
        className={`absolute bottom-0.5 left-0 top-0.5 rounded-[4px] border border-edge bg-surface ${
          dragging
            ? "transition-[width] duration-150"
            : armed
              ? "transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
              : ""
        }`}
        style={{ transform: `translateX(${pill.x}px)`, width: pill.w, opacity: pill.visible ? 1 : 0 }}
      />
      {items.map((item, i) => {
        const active = i === activeIndex;
        const shown = i === shownIndex;
        return (
          <Link
            key={item.href}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            href={item.href}
            draggable={false}
            aria-current={active ? "page" : undefined}
            className={`relative flex h-8 items-center gap-1.5 rounded-[4px] px-2 text-[13px] font-medium transition-colors duration-150 sm:px-3 ${
              shown ? "text-ink-strong" : "text-muted hover:text-ink-strong"
            }`}
          >
            {shown && <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
