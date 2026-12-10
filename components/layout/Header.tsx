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
      <Container className="flex h-14 items-center justify-between gap-2 sm:gap-3">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 max-[359px]:hidden" aria-label={site.name}>
          <Avatar size={30} />
          <span className="hidden text-[14px] font-semibold tracking-[-0.015em] text-ink-strong transition-colors group-hover:text-accent-text sm:inline">
            {site.name}
          </span>
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <NavLinks />
          <Search />
          <SettingsMenu />
        </div>
      </Container>
    </header>
  );
}
