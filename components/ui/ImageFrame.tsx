import { Image as ImageIcon } from "@phosphor-icons/react/dist/ssr";
import { withBase } from "@/lib/base";
import { T } from "@/components/i18n/locale";

const ratios = {
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
} as const;

// 图片容器：有 src 时直接展示图片（无外框）；无 src 时显示点阵占位框。
export default function ImageFrame({
  src,
  alt = "",
  ratio = "16/10",
  hint = <T k="image.cover" />,
  compact = false,
  className = "",
}: {
  src?: string;
  alt?: string;
  ratio?: keyof typeof ratios;
  hint?: React.ReactNode;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden ${src ? "" : "border border-edge bg-canvas"} ${compact ? "rounded" : "rounded-md"} ${ratios[ratio]} ${className}`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={withBase(src)}
          alt={alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
      ) : (
        <div className="bg-dots flex size-full flex-col items-center justify-center gap-2.5 text-center">
          <span
            className={`flex items-center justify-center rounded border border-edge bg-surface text-muted ${compact ? "size-7" : "size-10"}`}
          >
            <ImageIcon size={compact ? 14 : 18} weight="regular" />
          </span>
          {!compact && <span className="px-4 font-mono text-[11px] text-muted">{hint}</span>}
        </div>
      )}
    </div>
  );
}
