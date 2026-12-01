import { Mail, MapPin } from "lucide-react";
import Container from "@/components/layout/Container";
import { footer, site, uiText } from "@/content/site";
import { filled, isFilled } from "@/lib/content";
import { getCurrentYear } from "@/lib/date";
import FooterLinkList, {
  footerLinkClasses as linkClasses,
} from "@/components/layout/FooterLinkList";

const Footer = async () => {
  const year = await getCurrentYear();
  const navLinks = filled(site.nav);
  const moreLinks = filled(site.footerLinks);
  const socialLinks = filled(site.socialLinks).map((link) => ({
    ...link,
    external: true,
  }));
  const hasEmail = isFilled(site.email);
  const hasAddress = isFilled(site.address);

  return (
    <footer className="bg-navy text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <p className="text-lg font-bold">{site.name}</p>
            {isFilled(footer.blurb) && (
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
                {footer.blurb}
              </p>
            )}
          </div>

          <nav
            aria-label={uiText.footerNavLabel}
            className="grid gap-10 sm:col-span-2 sm:grid-cols-2 lg:col-span-4"
          >
            {navLinks.length > 0 && (
              <FooterLinkList
                title={footer.navTitle}
                titleId="footer-nav-title"
                links={navLinks}
              />
            )}
            {moreLinks.length > 0 && (
              <FooterLinkList
                title={footer.moreTitle}
                titleId="footer-more-title"
                links={moreLinks}
              />
            )}
          </nav>

          {(hasEmail || hasAddress || socialLinks.length > 0) && (
            <div className="sm:col-span-2 lg:col-span-3">
              <h2 className="text-sm font-semibold text-white">
                {footer.contactTitle}
              </h2>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-white/80">
                {hasEmail && (
                  <li className="flex items-start gap-2">
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0"
                    />
                    <span className="sr-only">{uiText.emailLabel}: </span>
                    <a
                      href={`mailto:${site.email}`}
                      className={`${linkClasses} break-all`}
                    >
                      {site.email}
                    </a>
                  </li>
                )}
                {hasAddress && (
                  <li className="flex items-start gap-2">
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0"
                    />
                    <span className="sr-only">{uiText.addressLabel}: </span>
                    <address className="not-italic">{site.address}</address>
                  </li>
                )}
              </ul>
              {socialLinks.length > 0 && (
                <div className="mt-6">
                  <FooterLinkList
                    title={uiText.socialLabel}
                    titleId="footer-social-title"
                    links={socialLinks}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="text-sm text-white/70">
            © {year} {footer.copyright}
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
