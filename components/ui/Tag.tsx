const tones = {
  neutral: "bg-subtle text-muted border-edge",
  red: "bg-red-bg text-red-fg border-red-fg/20",
  blue: "bg-blue-bg text-blue-fg border-blue-fg/20",
  green: "bg-green-bg text-green-fg border-green-fg/20",
  yellow: "bg-yellow-bg text-yellow-fg border-yellow-fg/20",
} as const;

const dots = {
  neutral: "bg-muted",
  red: "bg-red-fg",
  blue: "bg-blue-fg",
  green: "bg-green-fg",
  yellow: "bg-yellow-fg",
} as const;

export type Tone = keyof typeof tones;

export default function Tag({
  tone = "neutral",
  dot = false,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] ${tones[tone]}`}
    >
      {dot && <span aria-hidden className={`size-1.5 rounded-full ${dots[tone]}`} />}
      {children}
    </span>
  );
}
