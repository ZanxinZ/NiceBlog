import Link from "next/link";

const variants = {
  primary: "bg-accent text-on-accent border border-accent hover:bg-accent-hover hover:border-accent-hover",
  secondary: "surface text-ink-strong hover:bg-well-hover hover:border-muted/70",
} as const;

// 精密工业按钮：小圆角、150ms 利落过渡。
export default function Button({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
}) {
  const className = `inline-flex h-10 items-center gap-2 rounded-md px-4 text-[14px] font-medium transition-colors duration-150 ${variants[variant]}`;
  const external = /^(https?:|mailto:)/.test(href);

  return external ? (
    <a href={href} className={className} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
