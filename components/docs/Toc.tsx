"use client";

import { useActiveHeading } from "@/components/useActiveHeading";
import type { Heading } from "@/lib/content";
import { useT } from "@/components/i18n/locale";

export default function Toc({ headings }: { headings: Heading[] }) {
  const t = useT();
  const [active, select] = useActiveHeading(headings);

  if (headings.length === 0) return null;

  return (
    <nav aria-label={t("toc.page")} className="text-[13px]">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{t("toc.page")}</p>
      <ul className="mt-3 space-y-1 border-l border-edge">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={() => select(h.id)}
              aria-current={active === h.id ? "location" : undefined}
              className={`-ml-px block border-l-2 py-1 transition-colors ${h.depth === 3 ? "pl-5" : "pl-3.5"} ${
                active === h.id
                  ? "border-accent font-medium text-accent-text"
                  : "border-transparent text-muted hover:border-muted/50 hover:text-ink-strong"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
