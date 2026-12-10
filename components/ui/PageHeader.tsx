import Reveal from "./Reveal";

// 瑞士网格页头：等宽索引标签 + 紧凑大标题 + 1px 底部分割线。
export default function PageHeader({
  eyebrow,
  title,
  description,
  action,
  children,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className={`mb-8 border-b border-edge pb-6 pt-10 sm:mb-10 sm:pb-8 sm:pt-12 ${action ? "relative z-20" : ""}`}>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          {eyebrow && (
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent-text">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {eyebrow}
            </p>
          )}
          {title && (
            <h1 className="mt-2 text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-strong sm:text-[36px]">
              {title}
            </h1>
          )}
        </div>
        {action}
      </div>
      {description && <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-muted sm:text-[16px]">{description}</p>}
      {children}
    </Reveal>
  );
}
