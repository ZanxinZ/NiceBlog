"use client";

import { useEffect, useRef, useState } from "react";

// 动感渐进式滚动显隐：模块滚入视口时以机械回弹曲线依次上浮、缩放并聚焦（单次触发）。
export default function Reveal({
  as: Tag = "div",
  index = 0,
  className = "",
  children,
}: {
  as?: "div" | "li" | "section" | "article";
  index?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.08,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delay = `${Math.min(index, 6) * 85}ms`;

  return (
    <Tag
      ref={ref as never}
      data-revealed={shown ? "true" : "false"}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": delay } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
