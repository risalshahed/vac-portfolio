import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";
import { isFilled, resolveCta } from "@/lib/content";
import type { CtaBannerContent } from "@/types/content";

type CtaBannerProps = {
  id: string;
  content: CtaBannerContent;
};

const CtaBanner = ({ id, content }: CtaBannerProps) => {
  const primary = resolveCta(content.primaryCta);
  const secondary = content.secondaryCta && resolveCta(content.secondaryCta);
  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId} className="py-12 sm:py-16 lg:py-20">
      <div className="rounded-xl bg-navy px-6 py-12 text-center sm:px-12 sm:py-16">
        <h2
          id={titleId}
          className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl"
        >
          {content.title}
        </h2>
        {isFilled(content.description) && (
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-white/80">
            {content.description}
          </p>
        )}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            href={primary.href}
            external={primary.external}
            variant={primary.variant ?? "primary"}
            size="lg"
            className="focus-visible:outline-white"
          >
            {primary.label}
          </Button>
          {secondary && (
            <Button
              href={secondary.href}
              external={secondary.external}
              variant={secondary.variant ?? "secondary"}
              size="lg"
              className="focus-visible:outline-white"
            >
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
};

export default CtaBanner;
