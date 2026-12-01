import Link from "next/link";
import { uiText } from "@/content/site";
import type { NavLink } from "@/types/content";

export const footerLinkClasses =
  "rounded text-sm text-white/80 transition-colors hover:text-primary-on-dark focus-visible:outline-white";

type FooterLinkListProps = {
  title: string;
  titleId: string;
  links: NavLink[];
};

const FooterLinkList = ({ title, titleId, links }: FooterLinkListProps) => {
  return (
    <div>
      <h2 id={titleId} className="text-sm font-semibold text-white">
        {title}
      </h2>
      <ul aria-labelledby={titleId} className="mt-4 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLinkClasses}
              >
                {link.label}
                <span className="sr-only"> {uiText.opensInNewTab}</span>
              </a>
            ) : (
              <Link href={link.href} className={footerLinkClasses}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinkList;
