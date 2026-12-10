export default function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-edge bg-subtle px-1.5 font-mono text-[11px] leading-none text-muted">
      {children}
    </kbd>
  );
}
