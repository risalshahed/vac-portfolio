import { ChevronDown, ShoppingBag } from "lucide-react";
import TicketMessage from "@/components/sections/TicketMessage";
import Badge from "@/components/ui/Badge";
import type { SupportShowcaseLabels, SupportTicket } from "@/types/content";

type SupportTicketPanelProps = {
  ticket: SupportTicket;
  labels: SupportShowcaseLabels;
};

/** One ticket: customer message, Shopify actions, reply and (optionally) the escalation thread. */
const SupportTicketPanel = ({ ticket, labels }: SupportTicketPanelProps) => {
  const followUp = ticket.followUp ?? [];

  return (
    <article className="rounded-xl border border-navy/10 bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="neutral">
          {labels.ticketPrefix} #{ticket.number}
        </Badge>
        <Badge tone="neutral">
          {labels.orderPrefix} {ticket.order}
        </Badge>
        <Badge>{ticket.tag}</Badge>
      </div>
      <h4 className="mt-3 text-xl font-semibold text-navy">{ticket.title}</h4>

      <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col gap-6">
          <TicketMessage message={ticket.customerMessage} />

          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-navy/70 uppercase">
              <ShoppingBag aria-hidden="true" className="size-4 shrink-0" />
              {labels.actions}
            </p>
            <ol className="mt-3 space-y-3">
              {ticket.actions.map((action, index) => (
                <li key={action} className="flex gap-3 text-sm">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  <span className="leading-relaxed text-navy/80">{action}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <TicketMessage message={ticket.reply} />
      </div>

      {followUp.length > 0 && (
        <details className="group mt-8 rounded-xl border border-navy/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-navy hover:text-primary-dark [&::-webkit-details-marker]:hidden">
            {labels.followUp}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-navy/60 transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <ol className="grid gap-6 px-5 pb-6 lg:grid-cols-2 lg:gap-8">
            {followUp.map((message, index) => (
              <li key={index}>
                <TicketMessage message={message} />
              </li>
            ))}
          </ol>
        </details>
      )}
    </article>
  );
};

export default SupportTicketPanel;
