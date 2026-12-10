import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import { T } from "@/components/i18n/locale";

export default function NotFound() {
  return (
    <Container size="prose" className="py-20">
      <Card className="py-14 text-center sm:p-14">
        <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-accent-text">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          404 // NOT FOUND
        </p>
        <h1 className="mt-3 text-[28px] font-semibold tracking-[-0.025em] text-ink-strong sm:text-[34px]">
          <T k="notFound.title" />
        </h1>
        <p className="mt-2.5 text-[15px] text-muted">
          <T k="notFound.desc" />
        </p>
        <div className="mt-7">
          <Button href="/">
            <T k="common.backHome" />
          </Button>
        </div>
      </Card>
    </Container>
  );
}
