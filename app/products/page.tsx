import type { Metadata } from "next";
import ProjectGrid from "@/components/ProjectGrid";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import { getProducts } from "@/lib/projects";
import { T } from "@/components/i18n/locale";

export const metadata: Metadata = { title: "产品" };

export default function Products() {
  return (
    <Container className="pb-8">
      <PageHeader eyebrow="Products" />
      <ProjectGrid projects={getProducts()} hrefBase="/products/" emptyDir="content/products/" emptyTitle={<T k="empty.products" />} horizontal />
    </Container>
  );
}
