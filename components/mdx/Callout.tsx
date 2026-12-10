import { Info, Lightbulb, Warning } from "@phosphor-icons/react/dist/ssr";

const types = {
  note: { icon: Info, badge: "bg-blue-bg text-blue-fg", border: "border-l-blue-fg" },
  tip: { icon: Lightbulb, badge: "bg-green-bg text-green-fg", border: "border-l-green-fg" },
  warn: { icon: Warning, badge: "bg-yellow-bg text-yellow-fg", border: "border-l-yellow-fg" },
} as const;

export default function Callout({ type = "note", children }: { type?: keyof typeof types; children: React.ReactNode }) {
  const { icon: Icon, badge, border } = types[type] ?? types.note;
  return (
    <div
      className={`not-prose my-6 flex gap-3 rounded-md border border-edge border-l-2 bg-subtle p-4 text-[14px] leading-relaxed text-ink ${border}`}
    >
      <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded ${badge}`}>
        <Icon size={14} weight="bold" />
      </span>
      <div className="min-w-0 [&_code]:rounded [&_code]:border [&_code]:border-edge [&_code]:bg-surface [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.85em]">
        {children}
      </div>
    </div>
  );
}
