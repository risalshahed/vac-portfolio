import { isFilled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { SectionIntro } from "@/types/content";

type SectionHeaderProps = {
  /** id for the heading, referenced by the section's aria-labelledby. */
  id: string;
  intro: SectionIntro;
  as?: "h1" | "h2";
  /** "lg" for the page-level h1. */
  size?: "default" | "lg";
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

const SectionHeader = ({
  id,
  intro,
  as: Heading = "h2",
  size = "default",
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) => {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {isFilled(intro.eyebrow) && (
        <p
          className={cn(
            "text-sm font-semibold tracking-wide uppercase",
            dark ? "text-white/80" : "text-primary-dark",
          )}
        >
          {intro.eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={cn(
          "mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl",
          size === "lg" && "lg:text-5xl",
          dark ? "text-white" : "text-navy",
        )}
      >
        {intro.title}
      </Heading>
      {isFilled(intro.intro) && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed text-pretty",
            dark ? "text-white/80" : "text-navy/75",
          )}
        >
          {intro.intro}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
