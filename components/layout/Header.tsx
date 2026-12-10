import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Container from "@/components/ui/Container";
import NavLinks from "./NavLinks";
import Search from "./Search";
import SettingsMenu from "./SettingsMenu";
import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="glass sticky top-0 z-40 print:hidden">
      <Container className="flex h-[68px] items-center justify-between gap-2 sm:gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-3 rounded-full max-[359px]:hidden" aria-label={site.name}>
          <Avatar size={40} />
          <span className="hidden text-[15px] font-semibold tracking-[-0.01em] text-ink-strong sm:inline">{site.name}</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <NavLinks />
          <Search />
          <SettingsMenu />
        </div>
      </Container>
    </header>
  );
}
