import { CircleCheck } from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import Button from "@/components/ui/Button";
import { filled, isFilled, resolveCta } from "@/lib/content";
import type { ExperienceHighlight } from "@/types/content";

type ProofHighlightProps = {
  id: string;
  content: ExperienceHighlight;
};

const ProofHighlight = ({ id, content }: ProofHighlightProps) => {
  const points = filled(content.points);
  // Stats stay hidden until the founders replace every TODO with a real figure.
  const stats = filled(content.stats);
  const cta = resolveCta(content.cta);
  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId} tone="navy">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader id={titleId} intro={content.intro} tone="dark" />
          {isFilled(content.note) && (
            <p className="mt-6 text-sm text-white/70">{content.note}</p>
          )}
          {isFilled(cta.href) && (
            <Button
              href={cta.href}
              external={cta.external}
              variant={cta.variant ?? "secondary"}
              className="mt-8"
            >
              {cta.label}
            </Button>
          )}
        </div>

        {points.length > 0 && (
          <ul className="flex flex-col gap-4 self-center rounded-xl border border-white/15 bg-white/5 p-6 sm:p-8">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CircleCheck
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-white"
                />
                <span className="leading-relaxed text-white/90">{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {stats.length > 0 && (
        <dl className="mt-12 grid gap-6 border-t border-white/15 pt-10 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-white/75">{stat.label}</dt>
              <dd className="text-3xl font-bold tracking-tight text-white">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  );
};

export default ProofHighlight;
