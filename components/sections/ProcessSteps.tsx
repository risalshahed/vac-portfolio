import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import { filled, isFilled } from "@/lib/content";
import type { ProcessStep, SectionIntro } from "@/types/content";

type ProcessStepsProps = {
  /** Section anchor, e.g. "how-it-works". */
  id: string;
  intro: SectionIntro;
  steps: ProcessStep[];
  tone?: "white" | "surface";
};

const ProcessSteps = ({
  id,
  intro,
  steps,
  tone = "surface",
}: ProcessStepsProps) => {
  const visible = filled(steps);
  if (visible.length === 0) return null;

  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      <SectionHeader id={titleId} intro={intro} />

      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((step, index) => (
          <li
            key={step.title}
            className="relative flex flex-col rounded-xl border border-navy/10 bg-white p-6"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-white"
            >
              {index + 1}
            </span>
            <h3 className="mt-5 text-lg font-semibold text-navy">
              {step.title}
            </h3>
            {isFilled(step.duration) && (
              <p className="mt-1 text-sm font-medium text-primary-dark">
                {step.duration}
              </p>
            )}
            <p className="mt-3 leading-relaxed text-navy/75">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default ProcessSteps;
