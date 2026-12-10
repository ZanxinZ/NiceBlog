"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDown, CaretLeft } from "@phosphor-icons/react";
import { useT } from "@/components/i18n/locale";
import type { DocGroup } from "@/lib/docs";

// Fumadocs 风格左侧目录树：1px 线框面板 + 2px 工程橙激活指示条。
export default function DocsSidebar({ tree }: { tree: DocGroup[] }) {
  const t = useT();
  const raw = usePathname();
  const pathname = raw.endsWith("/") ? raw : raw + "/";
  const current = tree
    .flatMap((g) => [...(g.href ? [{ href: g.href, title: g.title }] : []), ...g.pages])
    .find((p) => p.href === pathname);

  const list = (
    <nav className="space-y-5 text-[14px]">
      <Link
        href="/about/"
        className="inline-flex h-8 items-center gap-1 px-2 font-mono text-[12px] font-medium text-muted transition-colors hover:text-accent-text"
      >
        <CaretLeft size={13} weight="bold" />
        {t("docs.about")}
      </Link>
      {tree.map((g) => (
        <div key={g.key || "start"}>
          {g.href ? (
            <SidebarLink
              href={g.href}
              active={pathname === g.href}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
            >
              {g.title}
            </SidebarLink>
          ) : (
            <p className="px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{g.title}</p>
          )}
          <ul className="mt-1 space-y-0.5 border-l border-line pl-2">
            {g.pages.map((p) => (
              <li key={p.href}>
                <SidebarLink href={p.href} active={pathname === p.href}>
                  {p.title}
                </SidebarLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <details className="surface group rounded-lg lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-[14px] font-medium">
          <span className="text-ink-strong">{current?.title ?? t("docs.toc")}</span>
          <CaretDown size={14} weight="bold" className="text-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="border-t border-edge p-3">{list}</div>
      </details>
      <aside className="hidden lg:block">
        <div className="surface sticky top-[72px] max-h-[calc(100vh-92px)] overflow-y-auto rounded-lg p-3">{list}</div>
      </aside>
    </>
  );
}

function SidebarLink({
  href,
  active,
  className = "",
  children,
}: {
  href: string;
  active: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-8 items-center rounded px-2.5 py-1.5 transition-colors ${
        active
          ? "border-l-2 border-accent bg-accent-soft font-medium text-accent-text"
          : "text-ink hover:bg-well-hover hover:text-ink-strong"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
