"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, isActivePath } from "@/lib/utils";
import type { NavLink } from "@/types/content";

type DesktopNavLinksProps = {
  links: NavLink[];
};

// Client leaf only so the active link can read the current path.
const DesktopNavLinks = ({ links }: DesktopNavLinksProps) => {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1">
      {links.map((link) => {
        const active = isActivePath(pathname, link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex border-b-2 px-3 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary-dark",
                active
                  ? "border-primary text-primary-dark"
                  : "border-transparent text-navy/80",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default DesktopNavLinks;
