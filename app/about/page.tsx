import type { Metadata } from "next";
import Link from "next/link";
import {
  Browsers,
  CaretRight,
  DeviceMobile,
  TreeStructure,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import ProfileCard from "@/components/home/ProfileCard";
import Card, { CardTitle } from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import ShareButton from "@/components/ui/ShareButton";
import { getDocTree } from "@/lib/docs";
import { site } from "@/lib/site";
import { T } from "@/components/i18n/locale";

export const metadata: Metadata = { title: "关于" };

const icons = {
  mobile: DeviceMobile,
  web: Browsers,
  architecture: TreeStructure,
  tooling: Wrench,
};

export default function About() {
  const docGroups = getDocTree().filter((g) => g.key);

  return (
    <Container className="pb-8">
      <div data-pagefind-body>
        <PageHeader
          eyebrow="About"
          title={<T k="about.hi" vars={{ name: site.name }} />}
          description=""
          action={<ShareButton />}
        />

        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid content-start gap-5">
            <Reveal>
              <ProfileCard />
            </Reveal>
            <Reveal index={1}>
              <Card>
                <CardTitle>
                  <T k="about.stack" />
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  {site.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-edge bg-subtle px-2.5 py-1 font-mono text-[12px] text-ink"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
            <Reveal index={2}>
              <Card>
                <CardTitle>
                  <T k="about.skills" />
                </CardTitle>
                <ul className="divide-y divide-line">
                  {site.capabilities.map((c) => {
                    const Icon = icons[c.icon];
                    return (
                      <li key={c.title} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                        <Icon size={18} weight="bold" className="mt-0.5 shrink-0 text-accent" />
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold text-ink-strong">{c.title}</p>
                          <p className="mt-1 text-[13px] leading-relaxed text-muted">{c.body}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </Reveal>
          </div>

          <div className="grid content-start gap-5">
            <Reveal index={1}>
              <Card>
                <CardTitle>
                  <T k="about.experience" />
                </CardTitle>
                <ol className="divide-y divide-line">
                  {site.experience.map((e) => (
                    <li key={e.period} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="text-[15px] font-semibold text-ink-strong">
                          {e.role} <span className="font-normal text-muted">· {e.org}</span>
                        </p>
                        <p className="font-mono text-[11px] tabular-nums text-muted">{e.period}</p>
                      </div>
                      <ul className="mt-2.5 grid gap-1.5">
                        {e.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-[14px] leading-relaxed text-ink">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </Card>
            </Reveal>
            <Reveal index={2}>
              <Card>
                <CardTitle>
                  <T k="about.now" />
                </CardTitle>
                <ul className="divide-y divide-line">
                  {site.now.map((item, i) => (
                    <li key={item} className="flex min-h-10 items-center gap-3 py-2.5 text-[14px] text-ink">
                      <span className="font-mono text-[11px] tabular-nums text-accent-text">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>

        {docGroups.length > 0 && (
          <Reveal className="mt-5">
            <Card>
              <CardTitle
                action={
                  <Link
                    href="/docs/"
                    className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-accent-text hover:underline"
                  >
                    <T k="common.more" /> <CaretRight size={12} weight="bold" />
                  </Link>
                }
              >
                <T k="about.docs" />
              </CardTitle>
              <ul className="divide-y divide-line">
                {docGroups.map((g) => (
                  <li key={g.key}>
                    <Link
                      href={g.href ?? g.pages[0]?.href ?? "/docs/"}
                      className="group -mx-2 flex min-h-11 items-center gap-4 rounded px-2 py-3 transition-colors hover:bg-well-hover"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] font-medium text-ink-strong transition-colors group-hover:text-accent-text">
                          {g.title}
                        </p>
                        {g.description && <p className="mt-0.5 text-[13px] text-muted">{g.description}</p>}
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-muted">
                        <T k="common.count" vars={{ n: g.pages.length }} />
                      </span>
                      <CaretRight
                        size={14}
                        weight="bold"
                        className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        )}
      </div>
    </Container>
  );
}
