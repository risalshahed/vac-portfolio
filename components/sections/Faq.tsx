import { ChevronDown } from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import type { FaqItem, SectionIntro } from "@/types/content";

type FaqProps = {
  id: string;
  intro: SectionIntro;
  /** Already filtered with filled(), so the same list can feed FAQPage JSON-LD. */
  items: FaqItem[];
  tone?: "white" | "surface";
};

// Native <details>/<summary>: keyboard accessible with no client JS.
const Faq = ({ id, intro, items, tone = "surface" }: FaqProps) => {
  if (items.length === 0) return null;

  const titleId = `${id}-title`;

  return (
    <Section id={id} labelledBy={titleId} tone={tone} size="narrow">
      <SectionHeader id={titleId} intro={intro} align="center" />

      <div className="mt-10 divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-5 text-left font-semibold text-navy hover:text-primary-dark sm:px-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base sm:text-lg">{item.question}</h3>
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-navy/60 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="px-5 pb-6 leading-relaxed text-navy/75 sm:px-6">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
};

export default Faq;
