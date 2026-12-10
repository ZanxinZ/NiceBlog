import Link from "next/link";
import Markdown from "@/components/mdx/Markdown";
import Toc from "./Toc";
import { extractHeadings } from "@/lib/content";
import { getDocsInOrder, type Doc } from "@/lib/docs";
import { T } from "@/components/i18n/locale";

export default function DocView({ doc }: { doc: Doc }) {
  const ordered = getDocsInOrder();
  const i = ordered.findIndex((d) => d.href === doc.href);
  const prev = i > 0 ? ordered[i - 1] : null;
  const next = i >= 0 && i < ordered.length - 1 ? ordered[i + 1] : null;

  return (
    <div className="mt-5 lg:mt-0 xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-6">
      <article data-pagefind-body className="surface min-w-0 rounded-lg p-6 sm:p-9">
        <header className="mb-8 border-b border-edge pb-6">
          <h1 className="text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink-strong sm:text-[34px]">{doc.title}</h1>
          {doc.description && <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{doc.description}</p>}
        </header>
        <Markdown source={doc.content} />

        {(prev || next) && (
          <nav data-pagefind-ignore className="mt-12 grid gap-3 border-t border-edge pt-6 sm:grid-cols-2">
            {prev && <PagerLink doc={prev} label={<T k="docs.prev" />} />}
            {next && <PagerLink doc={next} label={<T k="docs.next" />} className="sm:col-start-2 sm:text-right" />}
          </nav>
        )}
      </article>

      <aside className="hidden xl:block">
        <div className="sticky top-[72px] p-1">
          <Toc headings={extractHeadings(doc.content)} />
        </div>
      </aside>
    </div>
  );
}

function PagerLink({ doc, label, className = "" }: { doc: { href: string; title: string }; label: React.ReactNode; className?: string }) {
  return (
    <Link
      href={doc.href}
      className={`group rounded-md border border-edge bg-canvas px-4 py-3 transition-colors hover:border-muted/70 hover:bg-well-hover ${className}`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">{label}</p>
      <p className="mt-1 text-[14px] font-medium text-ink-strong transition-colors group-hover:text-accent-text">{doc.title}</p>
    </Link>
  );
}
