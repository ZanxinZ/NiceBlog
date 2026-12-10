const widths = {
  wide: "max-w-screen-2xl",
  prose: "max-w-3xl",
} as const;

export default function Container({
  size = "wide",
  className = "",
  children,
}: {
  size?: keyof typeof widths;
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`mx-auto w-full ${widths[size]} page-gutter ${className}`}>{children}</div>;
}
