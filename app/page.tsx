import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import PageDots from "@/components/home/PageDots";
import PostCard from "@/components/home/PostCard";
import PortalPage from "@/components/home/PortalPage";
import PostList from "@/components/PostList";
import ProjectGrid from "@/components/ProjectGrid";
import Card, { CardTitle } from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import { categories, getPosts, type Category } from "@/lib/posts";
import { T } from "@/components/i18n/locale";
import { getProducts, getProjects } from "@/lib/projects";

// 门户式首页：依次是博客（/blog）、产品、项目。
export default function Home() {
  const posts = getPosts();
  const latest = posts.slice(0, 4);
  const recent = posts.slice(4, 8);
  const projects = getProjects().filter((p) => p.featured);

  return (
    <>
      <PageDots
        pages={[
          { id: "writing", label: <T k="home.dot.writing" /> },
          { id: "products", label: <T k="home.dot.products" /> },
          { id: "projects", label: <T k="home.dot.projects" /> },
        ]}
      />

      <PortalPage id="writing" index={1} total={3} title={<T k="home.blog.title" />} description={<T k="home.blog.desc" />} action={{ href: "/blog/", label: <T k="common.more" /> }}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          {latest.length > 0 ? (
            <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">
              {latest.map((post, i) => (
                <Reveal key={`${post.category}/${post.slug}`} index={i} className="min-w-0">
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="min-w-0">
              <PostList posts={[]} />
            </Reveal>
          )}
          <div className="grid min-w-0 grid-cols-1 content-start gap-6">
            {recent.length > 0 && (
              <Reveal index={1}>
                <Card>
                  <CardTitle>
                    <T k="home.recent" />
                  </CardTitle>
                  <PostList posts={recent} inset />
                </Card>
              </Reveal>
            )}
            <Reveal index={2}>
              <Card>
                <CardTitle>
                  <T k="cat.label" />
                </CardTitle>
                <ul className="flat divide-y divide-edge overflow-hidden rounded-[18px] px-2">
                  {(Object.keys(categories) as Category[]).map((key) => (
                    <li key={key}>
                      <Link
                        href={`/blog/${key}/`}
                        className="group flex min-h-11 items-center gap-3 px-3 py-3"
                      >
                        <span className="flex-1 text-[16px] font-medium text-ink-strong"><T k={`cat.${key}`} /></span>
                        <span className="font-mono text-xs text-muted"><T k="common.count" vars={{ n: posts.filter((p) => p.category === key).length }} /></span>
                        <CaretRight size={16} weight="bold" className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </PortalPage>

      <PortalPage id="products" index={2} total={3} title={<T k="home.products.title" />} description={<T k="home.products.desc" />} action={{ href: "/products/", label: <T k="common.more" /> }}>
        <ProjectGrid projects={getProducts()} hrefBase="/products/" emptyDir="content/products/" emptyTitle={<T k="empty.products" />} horizontal />
      </PortalPage>

      <PortalPage id="projects" index={3} total={3} title={<T k="home.projects.title" />} description={<T k="home.projects.desc" />} action={{ href: "/projects/", label: <T k="common.more" /> }}>
        <ProjectGrid projects={projects} />
      </PortalPage>
    </>
  );
}
