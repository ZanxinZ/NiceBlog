import Link from "next/link";
import { ArrowUpRight, CaretLeft } from "@phosphor-icons/react/dist/ssr";
import Markdown from "@/components/mdx/Markdown";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import ImageFrame from "@/components/ui/ImageFrame";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import WindowChrome from "@/components/ui/WindowChrome";
import { withBase } from "@/lib/base";
import type { MessageKey } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { T } from "@/components/i18n/locale";

export default function ProjectDetail({
  project: p,
  back,
}: {
  project: Project;
  back: { href: string; label: React.ReactNode; hint: React.ReactNode };
}) {
  const facts = (
    [
      { key: "project.year", value: p.year },
      { key: "project.role", value: p.role },
      { key: "project.stack", value: p.stack.join(" · ") },
    ] satisfies { key: MessageKey; value: string }[]
  ).filter((f) => f.value);

  return (
    <Container className="pb-8 pt-6 sm:pt-10">
      <Link
        href={back.href}
        className="inline-flex h-9 items-center gap-1 font-mono text-[12px] font-medium text-muted transition-colors hover:text-accent-text"
      >
        <CaretLeft size={14} weight="bold" />
        {back.label}
      </Link>

      <article data-pagefind-body className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-5">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
          <Reveal className="min-w-0">
            <Card variant="flat" className="flex h-full flex-col sm:p-7">
              {p.status && (
                <div>
                  <Tag tone={p.tone} dot>
                    {p.status}
                  </Tag>
                </div>
              )}
              <h1 className="mt-3 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-strong sm:text-[34px]">
                {p.title}
              </h1>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.summary}</p>
              <dl className="mt-6 divide-y divide-line border-y border-edge">
                {facts.map((f) => (
                  <div key={f.key} className="flex min-h-10 items-center justify-between gap-4 py-2">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      <T k={f.key} />
                    </dt>
                    <dd className="text-right font-mono text-[13px] text-ink-strong">{f.value}</dd>
                  </div>
                ))}
              </dl>
              {p.links.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
                  {p.links.map((l, i) => (
                    <Button key={l.href} href={l.href} variant={i === 0 ? "primary" : "secondary"}>
                      {l.label} <ArrowUpRight size={14} weight="bold" />
                    </Button>
                  ))}
                </div>
              )}
            </Card>
          </Reveal>
          <Reveal index={1} className="flex min-w-0 items-center [&>*]:w-full">
            {p.cover || !p.preview ? (
              <ImageFrame src={p.cover} alt={p.title} hint={back.hint} />
            ) : (
              <WindowChrome title={p.previewTitle || p.slug}>
                <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-ink">{p.preview}</pre>
              </WindowChrome>
            )}
          </Reveal>
        </div>

        {p.screenshots.length > 0 && (
          <Reveal index={2} className="min-w-0">
            <div className="flex snap-x gap-4 overflow-x-auto pb-1">
              {p.screenshots.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={withBase(src)}
                  alt={`${p.title} 截图`}
                  loading="lazy"
                  className="w-[180px] shrink-0 snap-start rounded-md sm:w-[220px]"
                />
              ))}
            </div>
          </Reveal>
        )}

        {p.content.trim() && (
          <Reveal index={3}>
            <Card variant="flat" className="px-5 py-8 sm:px-10 sm:py-10">
              <div className="mx-auto max-w-3xl">
                <Markdown source={p.content} />
              </div>
            </Card>
          </Reveal>
        )}
      </article>
    </Container>
  );
}
