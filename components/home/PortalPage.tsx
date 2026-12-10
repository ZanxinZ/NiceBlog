import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

// 瑞士网格首页区块：顶部 1px 通栏分割线 + 工程编号标头 + 紧凑节奏。
export default function PortalPage({
  id,
  index,
  total,
  title,
  description,
  action,
  children,
}: {
  id: string;
  index: number;
  total: number;
  title: React.ReactNode;
  description: React.ReactNode;
  action: { href: string; label: React.ReactNode };
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-16 border-t border-edge py-12 first:border-t-0 first:pt-10 sm:py-16 sm:first:pt-12"
    >
      <Container>
        <Reveal className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.1em] text-muted">
              <span aria-hidden className="reveal-bar h-[2px] w-5 bg-accent" />
              <span className="text-accent-text">{String(index).padStart(2, "0")}</span>
              <span aria-hidden className="text-edge">/</span>
              <span>{String(total).padStart(2, "0")}</span>
            </p>
            <h2 className="mt-1.5 text-[28px] font-semibold leading-tight tracking-[-0.025em] text-ink-strong sm:text-[34px]">
              {title}
            </h2>
            <p className="mt-1.5 text-[15px] text-muted">{description}</p>
          </div>
          <Link
            href={action.href}
            className="surface group inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-md px-3.5 text-[13px] font-medium text-ink-strong transition-colors hover:border-muted/70 hover:bg-well-hover sm:self-auto"
          >
            <span>{action.label}</span>
            <ArrowUpRight size={14} weight="bold" className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </Link>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
