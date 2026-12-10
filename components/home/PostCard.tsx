import Card from "@/components/ui/Card";
import ImageFrame from "@/components/ui/ImageFrame";
import Tag from "@/components/ui/Tag";
import type { PostMeta } from "@/lib/posts";
import { T } from "@/components/i18n/locale";

// 首页博客页左侧的文章卡片，四张排成 2×2。
export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Card href={`/blog/${post.category}/${post.slug}/`} className="flex h-full flex-col">
      <ImageFrame src={post.cover} alt={post.title} hint={<T k="image.post" />} />
      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="blue">
            <T k={`cat.${post.category}`} />
          </Tag>
          <time dateTime={post.date} className="font-mono text-xs text-muted">
            {post.date}
          </time>
        </div>
        <h3 className="mt-2 line-clamp-2 text-[18px] font-semibold leading-snug tracking-[-0.01em] text-ink-strong transition-colors group-hover:text-accent">
          {post.title}
        </h3>
        {post.description && <p className="mt-1.5 line-clamp-2 text-[14px] text-muted">{post.description}</p>}
      </div>
    </Card>
  );
}
