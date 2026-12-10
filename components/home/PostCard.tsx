import Card from "@/components/ui/Card";
import ImageFrame from "@/components/ui/ImageFrame";
import Tag from "@/components/ui/Tag";
import type { PostMeta } from "@/lib/posts";
import { T } from "@/components/i18n/locale";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Card href={`/blog/${post.category}/${post.slug}/`} className="flex h-full flex-col p-4 sm:p-4">
      <ImageFrame src={post.cover} alt={post.title} hint={<T k="image.post" />} />
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tag tone="neutral">
            <T k={`cat.${post.category}`} />
          </Tag>
          <time dateTime={post.date} className="font-mono text-[11px] tabular-nums text-muted">
            {post.date}
          </time>
        </div>
        <h3 className="mt-2.5 line-clamp-2 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-ink-strong transition-colors group-hover:text-accent-text">
          {post.title}
        </h3>
        {post.description && <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{post.description}</p>}
      </div>
    </Card>
  );
}
