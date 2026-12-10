import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretLeft } from "@phosphor-icons/react/dist/ssr";
import CopyArticleButton from "@/components/blog/CopyArticleButton";
import PostToc from "@/components/blog/PostToc";
import Markdown from "@/components/mdx/Markdown";
import Container from "@/components/ui/Container";
import ImageFrame from "@/components/ui/ImageFrame";
import Tag from "@/components/ui/Tag";
import { T } from "@/components/i18n/locale";
import { extractHeadings } from "@/lib/content";
import { buildExport } from "@/lib/export";
import { getPost, getPosts, isCategory } from "@/lib/posts";

type Props = { params: Promise<{ category: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ category, slug }) => ({ category, slug }));
}

async function load(params: Props["params"]) {
  const { category, slug } = await params;
  return isCategory(category) ? getPost(category, slug) : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await load(params);
  return post ? { title: post.title, description: post.description } : {};
}

export default async function PostPage({ params }: Props) {
  const post = await load(params);
  if (!post || post.draft) notFound();

  const headings = extractHeadings(post.content);

  return (
    <Container className="pb-8 pt-6 sm:pt-8">
      <div>
        {headings.length > 0 && <PostToc headings={headings} />}

        <article data-pagefind-body className="surface min-w-0 rounded-lg px-5 py-7 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <header className="border-b border-edge pb-7">
              <Link
                href={`/blog/${post.category}/`}
                className="-ml-1 mb-3 inline-flex h-8 items-center gap-1 font-mono text-[12px] font-medium text-muted transition-colors hover:text-accent-text"
              >
                <CaretLeft size={14} weight="bold" />
                <T k={`cat.${post.category}`} />
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                <time dateTime={post.date} className="font-mono text-[12px] tabular-nums text-muted">
                  {post.date}
                </time>
                {post.tags.map((tag) => (
                  <Link key={tag} href={`/blog/?tag=${encodeURIComponent(tag)}`} className="transition-opacity hover:opacity-80">
                    <Tag>{tag}</Tag>
                  </Link>
                ))}
              </div>
              <div className="mt-3 flex items-start justify-between gap-4">
                <h1 className="min-w-0 text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink-strong sm:text-[36px]">
                  {post.title}
                </h1>
                <CopyArticleButton bundle={buildExport(post)} />
              </div>
              {post.description && <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-[16px]">{post.description}</p>}
              {post.cover && <ImageFrame src={post.cover} alt={post.title} className="mt-6" />}
            </header>
            <div className="pt-7">
              <Markdown source={post.content} />
            </div>
          </div>
        </article>
      </div>
    </Container>
  );
}
