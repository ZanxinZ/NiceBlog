import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import HoverPreview from "@/components/ui/HoverPreview";
import ImageFrame from "@/components/ui/ImageFrame";
import type { PostMeta } from "@/lib/posts";
import { T } from "@/components/i18n/locale";

// 瑞士网格表格式列表：1px 细线分隔，等宽日期与分类，整行 hover 高亮。
export default function PostList({
  posts,
  thumbnails = true,
  inset = false,
}: {
  posts: PostMeta[];
  thumbnails?: boolean;
  inset?: boolean;
}) {
  if (posts.length === 0) {
    return (
      <div className="surface rounded-lg px-6 py-12 text-center">
        <p className="text-[15px] font-semibold text-ink-strong">
          <T k="empty.posts" />
        </p>
        <p className="mt-1.5 text-[14px] text-muted">
          <T k="empty.postsHint" vars={{ dir: <code className="font-mono text-xs text-ink-strong">content/blog/</code> }} />
        </p>
      </div>
    );
  }

  return (
    <ul className={inset ? "divide-y divide-line" : "surface divide-y divide-line overflow-hidden rounded-lg"}>
      {posts.map((post) => (
        <li key={`${post.category}/${post.slug}`}>
          <Link
            href={`/blog/${post.category}/${post.slug}/`}
            className={`group flex min-h-11 items-center gap-3.5 transition-colors hover:bg-well-hover ${
              inset ? "-mx-2 rounded px-2 py-3" : "px-4 py-3.5 sm:px-5"
            }`}
          >
            {thumbnails && (
              <HoverPreview src={post.cover} alt={post.title}>
                <ImageFrame src={post.cover} alt="" ratio="1/1" compact className="w-12 shrink-0" />
              </HoverPreview>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium text-ink-strong transition-colors group-hover:text-accent-text sm:text-[15px]">
                {post.title}
              </p>
              {post.description && <p className="mt-0.5 line-clamp-1 text-[13px] text-muted">{post.description}</p>}
              <p className="mt-1 font-mono text-[11px] tabular-nums text-muted">
                {post.date} <span className="text-edge">/</span> <T k={`cat.${post.category}`} />
              </p>
            </div>
            <CaretRight
              size={14}
              weight="bold"
              className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
