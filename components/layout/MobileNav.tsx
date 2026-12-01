"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn, isActivePath } from "@/lib/utils";
import type { Cta, NavLink } from "@/types/content";

type MobileNavProps = {
  links: NavLink[];
  cta?: Cta;
  labels: {
    open: string;
    close: string;
    nav: string;
  };
};

const MobileNav = ({ links, cta, labels }: MobileNavProps) => {
  const pathname = usePathname();
  // Remember the path the menu was opened on: navigating anywhere else closes it
  // without needing an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isOpen = openOn === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      toggleRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpenOn(isOpen ? null : pathname)}
        className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-navy hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="sr-only">{isOpen ? labels.close : labels.open}</span>
        {isOpen ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <Menu aria-hidden="true" className="size-6" />
        )}
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b border-navy/10 bg-white shadow-lg"
      >
        <nav
          aria-label={labels.nav}
          className="mx-auto max-w-6xl px-4 py-4 sm:px-6"
        >
          <ul className="flex flex-col">
            {links.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-lg border-l-4 px-3 text-base font-medium transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary-dark",
                      active
                        ? "border-primary bg-primary/5 text-primary-dark"
                        : "border-transparent text-navy",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {cta && (
            <Button
              href={cta.href}
              external={cta.external}
              variant={cta.variant}
              size="lg"
              onClick={close}
              className="mt-4 w-full"
            >
              {cta.label}
            </Button>
          )}
        </nav>
      </div>
    </div>
  );
};

export default MobileNav;
