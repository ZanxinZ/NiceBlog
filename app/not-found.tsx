import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import { T } from "@/components/i18n/locale";

export default function NotFound() {
  return (
    <Container size="prose" className="py-20">
      <Card className="py-14 text-center sm:p-14">
        <p className="font-mono text-[13px] text-accent">404</p>
        <h1 className="mt-2 text-[34px] font-bold tracking-[-0.02em] text-ink-strong"><T k="notFound.title" /></h1>
        <p className="mt-3 text-[17px] text-muted"><T k="notFound.desc" /></p>
        <div className="mt-8">
          <Button href="/"><T k="common.backHome" /></Button>
        </div>
      </Card>
    </Container>
  );
}
