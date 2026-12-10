import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Card from "@/components/ui/Card";
import ImageFrame from "@/components/ui/ImageFrame";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import type { ProjectMeta } from "@/lib/projects";
import { T } from "@/components/i18n/locale";

export default function ProjectGrid({
  projects,
  hrefBase = "/projects/",
  emptyDir = "content/projects/",
  emptyTitle = <T k="empty.projects" />,
  horizontal = false,
}: {
  projects: ProjectMeta[];
  hrefBase?: string;
  emptyDir?: string;
  emptyTitle?: React.ReactNode;
  horizontal?: boolean;
}) {
  if (projects.length === 0) {
    return (
      <Card className="py-14 text-center">
        <p className="text-[15px] font-semibold text-ink-strong">{emptyTitle}</p>
        <p className="mt-1.5 text-[14px] text-muted">
          <T k="empty.projectsHint" vars={{ dir: <code className="font-mono text-xs text-ink-strong">{emptyDir}</code> }} />
        </p>
      </Card>
    );
  }

  if (horizontal) {
    return (
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} index={i} className="min-w-0">
            <ProjectCard project={p} href={hrefBase} />
          </Reveal>
        ))}
      </div>
    );
  }

  const [lead, ...others] = projects;
  const side = others.slice(0, 2);
  const rest = others.slice(2);

  return (
    <div className="grid gap-5">
      <div className={`grid gap-5 ${side.length ? "lg:grid-cols-[1.45fr_1fr]" : ""}`}>
        <Reveal className="min-w-0">
          <ProjectCard project={lead} href={hrefBase} lead />
        </Reveal>
        {side.length > 0 && (
          <div className="grid min-w-0 gap-5">
            {side.map((p, i) => (
              <Reveal key={p.slug} index={i + 1} className="min-w-0">
                <ProjectCard project={p} href={hrefBase} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
      {rest.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} index={i} className="min-w-0">
              <ProjectCard project={p} href={hrefBase} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project: p, href, lead = false }: { project: ProjectMeta; href: string; lead?: boolean }) {
  const vertical = lead;
  return (
    <Card href={`${href}${p.slug}/`} className={`flex h-full flex-col p-4 sm:p-5 ${vertical ? "" : "sm:flex-row sm:gap-5"}`}>
      <ImageFrame
        src={p.cover}
        alt={p.title}
        ratio={vertical ? "16/10" : "4/3"}
        hint={<T k="image.project" />}
        className={vertical ? "" : "sm:w-[44%] sm:shrink-0 sm:self-center"}
      />
      <div className={`flex min-w-0 flex-1 flex-col ${lead ? "pt-4" : "pt-4 sm:pt-0"}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {p.status && (
              <Tag tone={p.tone} dot>
                {p.status}
              </Tag>
            )}
            <span className="font-mono text-[11px] tabular-nums text-muted">{p.year}</span>
          </div>
          <span className="flex size-7 shrink-0 items-center justify-center rounded border border-edge bg-subtle text-muted transition-colors group-hover:border-accent/40 group-hover:bg-accent-soft group-hover:text-accent-text">
            <ArrowUpRight size={14} weight="bold" />
          </span>
        </div>
        <h3
          className={`mt-3 font-semibold tracking-[-0.02em] text-ink-strong transition-colors group-hover:text-accent-text ${
            lead ? "text-[22px] sm:text-[24px]" : "text-[18px]"
          }`}
        >
          {p.title}
        </h3>
        <p className={`mt-1.5 text-muted ${lead ? "text-[15px] leading-relaxed" : "line-clamp-3 text-[13px] leading-relaxed"}`}>
          {p.summary}
        </p>
        {p.stack.length > 0 && (
          <p className="mt-auto border-t border-line pt-3 font-mono text-[11px] text-muted">{p.stack.join(" · ")}</p>
        )}
      </div>
    </Card>
  );
}
