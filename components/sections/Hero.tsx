import Section from "@/components/layout/Section";
import HeroVisual from "@/components/sections/HeroVisual";
import Button from "@/components/ui/Button";
import { isFilled, resolveCta } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Hero as HeroContent } from "@/types/content";

type HeroProps = {
  content: HeroContent;
};

const Hero = ({ content }: HeroProps) => {
  const primary = resolveCta(content.primaryCta);
  const secondary = content.secondaryCta && resolveCta(content.secondaryCta);
  const visual = content.visual;

  return (
    <Section
      labelledBy="hero-title"
      tone="surface"
      className="border-b border-navy/10 pt-14 sm:pt-20 lg:pt-28"
    >
      <div
        className={cn(
          visual &&
            "grid gap-12 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-center xl:grid-cols-[minmax(0,1fr)_28rem]",
        )}
      >
        <div className="max-w-3xl">
          {isFilled(content.eyebrow) && (
            <p className="text-sm font-semibold tracking-wide text-primary-dark uppercase">
              {content.eyebrow}
            </p>
          )}
          <h1
            id="hero-title"
            className="mt-3 text-4xl leading-tight font-bold tracking-tight text-balance text-navy sm:text-5xl lg:text-6xl"
          >
            {content.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-navy/75 sm:text-xl">
            {content.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href={primary.href}
              external={primary.external}
              variant={primary.variant ?? "primary"}
              size="lg"
            >
              {primary.label}
            </Button>
            {secondary && (
              <Button
                href={secondary.href}
                external={secondary.external}
                variant={secondary.variant ?? "secondary"}
                size="lg"
              >
                {secondary.label}
              </Button>
            )}
          </div>

          {isFilled(content.note) && (
            <p className="mt-5 text-sm text-navy/70">{content.note}</p>
          )}
        </div>

        {visual && (
          <HeroVisual
            content={visual}
            className="w-full max-w-110 lg:max-w-none"
          />
        )}
      </div>
    </Section>
  );
};

export default Hero;
