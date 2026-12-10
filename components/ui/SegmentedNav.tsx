"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Pill = { x: number; w: number; visible: boolean };

// 移动超过这个距离（px）才算拖动，否则按普通点击处理。
const DRAG_THRESHOLD = 4;

// HIG 分段控件（链接版）：凹陷的轨道 + 一个会滑动的选中胶囊。
// - 胶囊是独立的一层，activeIndex 变化时用 transform 滑到新选项（带轻微回弹）；
// - 首次渲染、从「无选中」进入时直接定位，不从别处滑过来；
// - 按住后左右拖动，胶囊跟手移动，松手时吸附到最近的选项并跳转；
// - 要有滑动效果，组件需要在切换时保持挂载（放在 layout 里，而不是每个 page 各渲染一份）。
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
  // 拖动中胶囊下方的选项；松手后到路由真正切换前，用 pending 保持高亮。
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

  // 胶囊出现后的下一帧才开启过渡，之后在各项之间切换都会滑动。
  useEffect(() => {
    if (!pill.visible) {
      setArmed(false);
      return;
    }
    const id = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(id);
  }, [pill.visible]);

  // 指针相对轨道的横坐标 → 最近的选项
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
    // 胶囊中心跟随手指，但不超出首尾两项的范围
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
      className={`neu-inset relative inline-flex touch-pan-y select-none items-center gap-0.5 rounded-full p-1 sm:gap-1 ${className}`}
    >
      <span
        aria-hidden
        className={`absolute bottom-1 left-0 top-1 rounded-full bg-well ring-1 ring-edge ${
          dragging
            ? "transition-[width] duration-200"
            : armed
              ? "transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none"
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
            className={`relative flex h-9 items-center rounded-full px-1.5 text-[13px] font-medium sm:px-4 sm:text-[14px] transition-colors duration-300 ${
              shown ? "text-accent" : "text-muted hover:text-ink-strong"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
