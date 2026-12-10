"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PostList from "@/components/PostList";
import type { PostMeta } from "@/lib/posts";
import { useT } from "@/components/i18n/locale";

export default function FilteredPostList({ posts }: { posts: PostMeta[] }) {
  return (
    <Suspense fallback={<Filtered posts={posts} active={null} />}>
      <WithSearchParams posts={posts} />
    </Suspense>
  );
}

function WithSearchParams({ posts }: { posts: PostMeta[] }) {
  const tag = useSearchParams().get("tag");
  return <Filtered posts={posts} active={tag} />;
}

function Filtered({ posts, active }: { posts: PostMeta[]; active: string | null }) {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();

  const counts = new Map<string, number>();
  for (const p of posts) for (const tag of p.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  const tags = [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)! || a.localeCompare(b));

  const current = active && counts.has(active) ? active : null;
  const shown = current ? posts.filter((p) => p.tags.includes(current)) : posts;

  function select(tag: string | null) {
    router.replace(tag ? `${pathname}?tag=${encodeURIComponent(tag)}` : pathname, { scroll: false });
  }

  return (
    <>
      {tags.length > 0 && (
        <div role="group" aria-label={t("post.filterTags")} className="mb-4 flex flex-wrap gap-1.5">
          <Chip active={current === null} onClick={() => select(null)}>
            {t("common.all")}
          </Chip>
          {tags.map((tag) => (
            <Chip key={tag} active={current === tag} onClick={() => select(current === tag ? null : tag)}>
              {tag}
              <span className="ml-1.5 font-mono text-[11px] tabular-nums opacity-65">{counts.get(tag)}</span>
            </Chip>
          ))}
        </div>
      )}
      <PostList posts={shown} />
    </>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex h-7 items-center rounded border px-2.5 font-mono text-[12px] font-medium transition-colors ${
        active
          ? "border-accent bg-accent text-on-accent"
          : "border-edge bg-surface text-muted hover:border-muted/70 hover:bg-well-hover hover:text-ink-strong"
      }`}
    >
      {children}
    </button>
  );
}
