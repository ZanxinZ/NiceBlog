"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDown, CaretRight, MagnifyingGlass, X } from "@phosphor-icons/react";
import type { AiItemMeta, AiKind } from "@/lib/ai";
import { useT } from "@/components/i18n/locale";

export default function AiSidebar({ kinds }: { kinds: AiKind[] }) {
  const t = useT();
  const raw = usePathname();
  const pathname = raw.endsWith("/") ? raw : raw + "/";
  const [query, setQuery] = useState("");
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  const activeKind = kinds.find((k) => pathname.startsWith(k.href)) ?? kinds[0];
  const current = activeKind && [...activeKind.items, ...activeKind.groups.flatMap((g) => g.items)].find((i) => i.href === pathname);

  const q = query.trim().toLowerCase();
  const match = (i: AiItemMeta) => !q || [i.title, i.description, i.slug, ...i.tags].some((s) => s.toLowerCase().includes(q));

  const isOpen = (key: string, containsActive: boolean) => (q ? true : (toggled[key] ?? containsActive));
  const toggle = (key: string, containsActive: boolean) => setToggled((prev) => ({ ...prev, [key]: !(prev[key] ?? containsActive) }));

  const tree = kinds.map((kind) => {
    const items = kind.items.filter(match);
    const groups = kind.groups.map((g) => ({ ...g, items: g.items.filter(match) })).filter((g) => g.items.length > 0);
    const count = items.length + groups.reduce((n, g) => n + g.items.length, 0);
    if (q && count === 0) return null;

    const kindActive = kind.key === activeKind?.key;
    const open = isOpen(kind.key, kindActive);
    return (
      <li key={kind.key}>
        <button
          type="button"
          onClick={() => toggle(kind.key, kindActive)}
          aria-expanded={open}
          className="flex min-h-9 w-full items-center gap-1.5 rounded px-2 text-left text-[13px] font-semibold text-ink-strong transition-colors hover:bg-well-hover"
        >
          {open ? <CaretDown size={13} weight="bold" className="text-muted" /> : <CaretRight size={13} weight="bold" className="text-muted" />}
          <span className="flex-1">{kind.title}</span>
          <span className="font-mono text-[11px] font-normal tabular-nums text-muted">{count}</span>
        </button>

        {open && (
          <ul className="ml-3.5 mt-0.5 space-y-0.5 border-l border-line pl-2">
            {items.map((item) => (
              <ItemLink key={item.href} item={item} active={item.href === pathname} />
            ))}
            {groups.map((g) => {
              const key = `${kind.key}/${g.key}`;
              const groupActive = g.items.some((i) => i.href === pathname);
              const gOpen = isOpen(key, groupActive);
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => toggle(key, groupActive)}
                    aria-expanded={gOpen}
                    className="flex min-h-8 w-full items-center gap-1 rounded px-1.5 text-left text-[12px] font-medium text-muted transition-colors hover:bg-well-hover hover:text-ink-strong"
                  >
                    {gOpen ? <CaretDown size={11} weight="bold" /> : <CaretRight size={11} weight="bold" />}
                    <span className="flex-1">{g.title}</span>
                    <span className="pr-1 font-mono text-[11px] font-normal tabular-nums">{g.items.length}</span>
                  </button>
                  {gOpen && (
                    <ul className="ml-2.5 mt-0.5 space-y-0.5 border-l border-line pl-2">
                      {g.items.map((item) => (
                        <ItemLink key={item.href} item={item} active={item.href === pathname} />
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            {count === 0 && <li className="px-2.5 py-2 text-[12px] text-muted">{t("ai.empty")}</li>}
          </ul>
        )}
      </li>
    );
  });

  const panel = (
    <div className="space-y-3">
      <label className="recessed flex h-9 items-center gap-2 rounded-md px-2.5 text-muted focus-within:border-muted/80">
        <MagnifyingGlass size={14} weight="bold" className="shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("ai.filter")}
          aria-label={t("ai.filterLabel")}
          className="min-w-0 flex-1 bg-transparent text-[13px] text-ink-strong outline-none placeholder:text-muted"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label={t("ai.clear")} className="shrink-0 hover:text-ink-strong">
            <X size={13} weight="bold" />
          </button>
        )}
      </label>
      <nav aria-label={t("ai.nav")}>
        <ul className="space-y-1">{tree}</ul>
        {q && tree.every((n) => n === null) && <p className="px-3 py-6 text-center text-[13px] text-muted">{t("common.noMatch")}</p>}
      </nav>
    </div>
  );

  return (
    <>
      <details className="surface group rounded-lg lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 text-[14px] font-medium">
          <span className="truncate text-ink-strong">
            {activeKind?.title}
            {current && <span className="text-muted"> / {current.title}</span>}
          </span>
          <CaretDown size={14} weight="bold" className="shrink-0 text-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="border-t border-edge p-3">{panel}</div>
      </details>
      <aside className="hidden lg:block">
        <div className="surface sticky top-[72px] max-h-[calc(100vh-92px)] overflow-y-auto rounded-lg p-3">{panel}</div>
      </aside>
    </>
  );
}

function ItemLink({ item, active }: { item: AiItemMeta; active: boolean }) {
  return (
    <li>
      <Link
        href={item.href}
        title={item.description || item.title}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-8 items-center rounded px-2.5 py-1 text-[13px] transition-colors ${
          active
            ? "border-l-2 border-accent bg-accent-soft font-medium text-accent-text"
            : "text-ink hover:bg-well-hover hover:text-ink-strong"
        }`}
      >
        <span className="truncate">{item.title}</span>
      </Link>
    </li>
  );
}
