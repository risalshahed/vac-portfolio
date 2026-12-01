import type { ReactNode } from "react";
import Container from "@/components/layout/Container";
import { cn } from "@/lib/utils";

type SectionProps = {
  /** id of the heading inside this section (for aria-labelledby). */
  labelledBy: string;
  /** Anchor id, e.g. "ecommerce" on /who-we-help. */
  id?: string;
  tone?: "white" | "surface" | "navy";
  size?: "default" | "narrow";
  className?: string;
  containerClassName?: string;
  children: ReactNode;
};

const tones: Record<NonNullable<SectionProps["tone"]>, string> = {
  white: "bg-white text-navy",
  surface: "bg-surface text-navy",
  navy: "bg-navy text-white",
};

const Section = ({
  labelledBy,
  id,
  tone = "white",
  size = "default",
  className,
  containerClassName,
  children,
}: SectionProps) => {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      // scroll-mt keeps anchored headings clear of the sticky header
      className={cn(
        "scroll-mt-20 py-16 sm:py-20 lg:py-24",
        tones[tone],
        className,
      )}
    >
      <Container size={size} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
};

export default Section;
