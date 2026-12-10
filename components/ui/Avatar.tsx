import { withBase } from "@/lib/base";
import { site } from "@/lib/site";

// 头像：工业铭牌式微圆角边框。
export default function Avatar({ size = 64 }: { size?: number }) {
  const initials = site.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-edge ${site.avatar ? "bg-surface" : "bg-accent-soft"}`}
      style={{ width: size, height: size }}
    >
      {site.avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={withBase(site.avatar)} alt={site.name} className="size-full object-cover" />
      ) : (
        <span className="font-mono font-semibold text-accent-text" style={{ fontSize: size * 0.32 }}>
          {initials}
        </span>
      )}
    </span>
  );
}
