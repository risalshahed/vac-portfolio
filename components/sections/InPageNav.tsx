import Container from "@/components/layout/Container";
import { filled } from "@/lib/content";
import type { NavLink } from "@/types/content";

type InPageNavProps = {
  /** aria-label, e.g. "Industries on this page". */
  label: string;
  /** Hash links to sections on the same page, e.g. "#ecommerce". */
  links: NavLink[];
};

// Sticks below the 64px header. Sections it targets need scroll-mt-32 to clear both bars.
const InPageNav = ({ label, links }: InPageNavProps) => {
  const items = filled(links);
  if (items.length < 2) return null;

  return (
    <nav
      aria-label={label}
      className="sticky top-16 z-30 border-b border-navy/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85"
    >
      <Container>
        {/* Scrolls sideways on small screens instead of wrapping */}
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 py-3 sm:mx-0 sm:px-0">
          {items.map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className="inline-flex h-9 items-center rounded-full border border-navy/15 bg-white px-4 text-sm font-medium whitespace-nowrap text-navy transition-colors hover:border-primary hover:text-primary-dark"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
};

export default InPageNav;
