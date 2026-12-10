"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import Kbd from "@/components/ui/Kbd";
import { basePath } from "@/lib/base";
import { T, useT } from "@/components/i18n/locale";

type Result = { url: string; title: string; excerpt: string };

type Pagefind = {
  options: (opts: { baseUrl: string }) => Promise<void>;
  init: () => void;
  debouncedSearch: (q: string) => Promise<{ results: { data: () => Promise<{ url: string; meta: { title?: string }; excerpt: string }> }[] } | null>;
};

const importAtRuntime = new Function("url", "return import(url)") as (url: string) => Promise<Pagefind>;

export default function Search() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [status, setStatus] = useState<"idle" | "ready" | "unavailable">("idle");
  const pagefind = useRef<Pagefind | null>(null);

  const load = useCallback(async () => {
    if (pagefind.current) return;
    try {
      const mod = await importAtRuntime(`${basePath}/pagefind/pagefind.js`);
      await mod.options({ baseUrl: `${basePath}/` });
      mod.init();
      pagefind.current = mod;
      setStatus("ready");
    } catch {
      setStatus("unavailable");
    }
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  useEffect(() => {
    const pf = pagefind.current;
    if (!pf || !query.trim()) {
      setResults([]);
      return;
    }
    let cancelled = false;
    pf.debouncedSearch(query).then(async (search) => {
      if (!search || cancelled) return;
      const data = await Promise.all(search.results.slice(0, 8).map((r) => r.data()));
      if (!cancelled) setResults(data.map((d) => ({ url: d.url, title: d.meta.title ?? d.url, excerpt: d.excerpt })));
    });
    return () => {
      cancelled = true;
    };
  }, [query, status]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("search.label")}
        className="surface hidden h-9 items-center justify-center gap-2 rounded-md px-2.5 text-muted transition-colors hover:border-muted/70 hover:bg-well-hover hover:text-ink-strong sm:flex lg:min-w-[164px] lg:justify-between lg:px-3"
      >
        <span className="inline-flex items-center gap-2">
          <MagnifyingGlass size={15} weight="bold" />
          <span className="hidden text-[13px] lg:inline">{t("search.label")}</span>
        </span>
        <span className="hidden gap-0.5 lg:flex">
          <Kbd>⌘K</Kbd>
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-canvas/75 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-label={t("search.label")}
            className="surface w-full max-w-xl overflow-hidden rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-edge px-4">
              <MagnifyingGlass size={16} weight="bold" className="shrink-0 text-accent" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) window.location.assign(results[0].url);
                }}
                placeholder={t("search.placeholder")}
                className="h-12 w-full bg-transparent text-[14px] text-ink-strong outline-none placeholder:text-muted"
              />
              <Kbd>ESC</Kbd>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-1.5">
              {status === "unavailable" && (
                <p className="px-3 py-6 text-center font-mono text-xs text-muted">
                  <T k="search.noIndex" vars={{ cmd: <code className="font-mono text-ink-strong">pnpm search:dev</code> }} />
                </p>
              )}
              {status === "ready" && query.trim() && results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-muted">{t("search.noResult")}</p>
              )}
              {results.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  className="block rounded-md px-3 py-2.5 transition-colors hover:bg-well-hover"
                >
                  <p className="text-[14px] font-medium text-ink-strong">{r.title}</p>
                  <p
                    className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted [&_mark]:rounded-sm [&_mark]:bg-accent-soft [&_mark]:px-0.5 [&_mark]:text-accent-text"
                    dangerouslySetInnerHTML={{ __html: r.excerpt }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
