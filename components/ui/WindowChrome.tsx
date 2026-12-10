// 工业终端窗口外框，用于展示代码或目录结构预览。
export default function WindowChrome({
  title,
  className = "",
  children,
}: {
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`surface overflow-hidden rounded-lg ${className}`}>
      <div className="flex h-9 items-center gap-2 border-b border-edge bg-subtle px-3.5">
        <span className="size-2 rounded-full bg-accent" />
        <span className="size-2 rounded-full bg-edge" />
        <span className="size-2 rounded-full bg-edge" />
        {title && <span className="ml-2 truncate font-mono text-[11px] text-muted">{title}</span>}
      </div>
      {children}
    </div>
  );
}
