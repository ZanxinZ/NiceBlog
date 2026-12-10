import Link from "next/link";

// 工业线框卡片：1px 精密边框，可点击卡片带轻快悬停上浮与机械按压反馈。
export default function Card({
  href,
  variant = "raised",
  className = "",
  children,
}: {
  href?: string;
  variant?: "raised" | "flat";
  className?: string;
  children: React.ReactNode;
}) {
  const base = `${variant === "flat" ? "flat-panel" : "surface"} block rounded-lg p-5 sm:p-6 ${className}`;
  return href ? (
    <Link
      href={href}
      className={`group transition-[transform,border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-muted/80 hover:bg-well-hover/60 hover:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.16)] active:translate-y-0 active:scale-[0.99] dark:hover:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.7)] ${base}`}
    >
      {children}
    </Link>
  ) : (
    <div className={base}>{children}</div>
  );
}

// 区块小节标题：瑞士网格 + 工业等宽标签。
export function CardTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-2.5">
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{children}</h2>
      {action}
    </div>
  );
}
