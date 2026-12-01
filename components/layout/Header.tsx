import Link from "next/link";
import Container from "@/components/layout/Container";
import DesktopNavLinks from "@/components/layout/DesktopNavLinks";
import MobileNav from "@/components/layout/MobileNav";
import Button from "@/components/ui/Button";
import { site, uiText } from "@/content/site";
import { filled, resolveCta } from "@/lib/content";
import Image from "next/image";
import logo from '@/public/images/vac-logo.png';

const Header = () => {
  const links = filled(site.nav);
  const cta = site.headerCta && resolveCta(site.headerCta);

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg font-bold text-navy"
        >
          {/* Height-driven so the 2.6:1 logo scales cleanly: 44px mobile → 48px tablet → 56px desktop (header is 64px). */}
          <Image
            src={logo}
            alt={site.name}
            priority
            sizes="(min-width: 1024px) 146px, (min-width: 640px) 125px, 115px"
            className="h-11 w-auto sm:h-12 lg:h-14"
          />
        </Link>

        <nav aria-label={uiText.primaryNavLabel} className="hidden lg:block">
          <DesktopNavLinks links={links} />
        </nav>

        <div className="flex items-center gap-3">
          {cta && (
            <Button
              href={cta.href}
              external={cta.external}
              variant={cta.variant}
              size="sm"
              className="hidden sm:inline-flex"
            >
              {cta.label}
            </Button>
          )}
          <MobileNav
            links={links}
            cta={cta}
            labels={{
              open: uiText.openMenu,
              close: uiText.closeMenu,
              nav: uiText.mobileNavLabel,
            }}
          />
        </div>
      </Container>
    </header>
  );
};

export default Header;
