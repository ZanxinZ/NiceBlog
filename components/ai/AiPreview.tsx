import CopyArticleButton from "@/components/blog/CopyArticleButton";
import Markdown from "@/components/mdx/Markdown";
import Tag from "@/components/ui/Tag";
import type { AiItem } from "@/lib/ai";
import { buildExportFrom } from "@/lib/export";

function Panel({ children }: { children: React.ReactNode }) {
  return <div className="surface min-w-0 rounded-lg px-5 py-7 sm:px-9 sm:py-9">{children}</div>;
}

export function AiItemView({ item, kindTitle }: { item: AiItem; kindTitle: string }) {
  return (
    <Panel>
      <article data-pagefind-body className="mx-auto max-w-3xl">
        <header className="border-b border-edge pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent-text">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {kindTitle}
            </span>
            {item.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="min-w-0 text-[26px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink-strong sm:text-[32px]">
              {item.title}
            </h1>
            <CopyArticleButton bundle={buildExportFrom({ ...item, cover: "" })} />
          </div>
          {item.description && <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{item.description}</p>}
        </header>
        <div className="pt-7">
          <Markdown source={item.content} />
        </div>
      </article>
    </Panel>
  );
}
