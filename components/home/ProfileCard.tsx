import { EnvelopeSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import { site } from "@/lib/site";
import { T } from "@/components/i18n/locale";

export default function ProfileCard() {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <Avatar size={56} />
        <div className="min-w-0">
          <p className="text-[18px] font-semibold tracking-[-0.015em] text-ink-strong">{site.name}</p>
          <p className="font-mono text-[12px] text-muted">{site.role}</p>
        </div>
      </div>
      <p className="mt-4 text-[14px] leading-relaxed text-ink">{site.intro}</p>
      <div className="mt-5 flex gap-2.5">
        <a
          href={`mailto:${site.email}`}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-md border border-accent bg-accent text-[13px] font-medium text-on-accent transition-colors hover:border-accent-hover hover:bg-accent-hover"
        >
          <EnvelopeSimple size={16} weight="bold" />
          <T k="about.email" />
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="surface flex h-10 flex-1 items-center justify-center gap-2 rounded-md text-[13px] font-medium text-ink-strong transition-colors hover:border-muted/70 hover:bg-well-hover"
        >
          <GithubLogo size={16} weight="bold" />
          GitHub
        </a>
      </div>
    </Card>
  );
}
