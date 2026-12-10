import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { getProject, getProjects } from "@/lib/projects";
import { T } from "@/components/i18n/locale";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getProject((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const item = getProject((await params).slug);
  if (!item || item.draft) notFound();
  return <ProjectDetail project={item} back={{ href: "/projects/", label: <T k="project.back" />, hint: <T k="image.project" /> }} />;
}
