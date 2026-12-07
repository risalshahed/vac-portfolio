import { ChevronDown } from "lucide-react";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/sections/SectionHeader";
import SupportTicketPanel from "@/components/sections/SupportTicketPanel";
import Icon from "@/components/ui/Icon";
import Tabs from "@/components/ui/Tabs";
import { filled, isFilled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type {
  FeatureItem,
  SectionIntro,
  SupportPolicyItem,
  SupportShowcaseLabels,
  SupportTicket,
} from "@/types/content";

type HowWeHandleSupportProps = {
  id: string;
  intro: SectionIntro;
  /** Principle cards. */
  items: FeatureItem[];
  tickets: SupportTicket[];
  policy: SupportPolicyItem[];
  labels: SupportShowcaseLabels;
  /** Ticket open by default; falls back to the first. */
  defaultTicketId?: string;
  tone?: "white" | "surface";
};

const HowWeHandleSupport = ({
  id,
  intro,
  items,
  tickets,
  policy,
  labels,
  defaultTicketId,
  tone = "surface",
}: HowWeHandleSupportProps) => {
  const principles = filled(items);
  const visibleTickets = filled(tickets);
  const policyItems = filled(policy);
  if (principles.length === 0 && visibleTickets.length === 0) return null;

  const titleId = `${id}-title`;
  const ticketsTitleId = `${id}-tickets-title`;
  const cardTone = tone === "surface" ? "bg-white" : "bg-surface";
  const defaultIndex = Math.max(
    0,
    visibleTickets.findIndex((ticket) => ticket.id === defaultTicketId),
  );

  return (
    <Section id={id} labelledBy={titleId} tone={tone}>
      <SectionHeader id={titleId} intro={intro} />

      {principles.length > 0 && (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <li
              key={item.title}
              className={cn(
                "flex flex-col rounded-xl border border-navy/10 p-6",
                cardTone,
              )}
            >
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name={item.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-navy/75">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      )}

      {visibleTickets.length > 0 && (
        <div className="mt-14">
          <h3
            id={ticketsTitleId}
            className="text-2xl font-bold tracking-tight text-navy"
          >
            {labels.ticketsTitle}
          </h3>
          {isFilled(labels.ticketsIntro) && (
            <p className="mt-2 leading-relaxed text-navy/75">
              {labels.ticketsIntro}
            </p>
          )}

          <Tabs
            className="mt-6"
            label={labels.tabListLabel}
            defaultIndex={defaultIndex}
            tabs={visibleTickets.map((ticket) => ({
              id: `${id}-tab-${ticket.id}`,
              panelId: `${id}-panel-${ticket.id}`,
              label: ticket.tabLabel,
              prefix: `#${ticket.number}`,
            }))}
            panels={visibleTickets.map((ticket) => (
              <SupportTicketPanel
                key={ticket.id}
                ticket={ticket}
                labels={labels}
              />
            ))}
          />

          {policyItems.length > 0 && (
            <details
              className={cn(
                "group mt-6 rounded-xl border border-navy/10",
                cardTone,
              )}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-navy hover:text-primary-dark sm:px-6 [&::-webkit-details-marker]:hidden">
                {labels.policyTitle}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-navy/60 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <dl className="grid gap-x-8 gap-y-4 px-5 pb-6 text-sm sm:grid-cols-2 sm:px-6">
                {policyItems.map((item) => (
                  <div key={item.label}>
                    <dt className="font-semibold text-navy">{item.label}</dt>
                    <dd className="mt-1 leading-relaxed text-navy/75">
                      {item.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </details>
          )}
        </div>
      )}
    </Section>
  );
};

export default HowWeHandleSupport;
