import { EnvelopeSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-edge print:hidden">
      <Container className="py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-8 items-center gap-2 font-mono text-muted transition-colors hover:text-ink-strong"
            >
              <EnvelopeSimple size={15} weight="bold" />
              {site.email}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-2 font-mono text-muted transition-colors hover:text-ink-strong"
            >
              <GithubLogo size={15} weight="bold" />
              GitHub
            </a>
          </div>
          <p className="inline-flex items-center gap-2 font-mono text-[12px] text-muted">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
