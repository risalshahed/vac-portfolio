import {
  CornerDownRight,
  Lock,
  MessageSquare,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  MessageBlock,
  MessageListItem,
  TicketMessage as TicketMessageContent,
} from "@/types/content";

type TicketMessageProps = {
  message: TicketMessageContent;
  className?: string;
};

const styles: Record<
  TicketMessageContent["kind"],
  { icon: LucideIcon; bubble: string; label: string }
> = {
  // Incoming: corner points left; outgoing: corner points right.
  customer: {
    icon: MessageSquare,
    bubble: "rounded-tl-sm border-navy/10 bg-surface",
    label: "text-navy/70",
  },
  agent: {
    icon: CornerDownRight,
    bubble: "rounded-tr-sm border-primary/20 bg-primary-light",
    label: "text-primary-dark",
  },
  internal: {
    icon: Lock,
    bubble: "border-dashed border-navy/30 bg-white",
    label: "text-navy/70",
  },
  manager: {
    icon: UserCheck,
    bubble: "rounded-tl-sm border-navy/10 bg-navy/5",
    label: "text-navy/70",
  },
};

const renderListItem = (item: MessageListItem, key: number) => {
  if (typeof item === "string") return <li key={key}>{item}</li>;
  return (
    <li key={key}>
      <strong className="font-semibold text-navy">{item.lead}</strong>{" "}
      {item.text}
    </li>
  );
};

const renderBlock = (block: MessageBlock, key: number) => {
  if (typeof block === "string") return <p key={key}>{block}</p>;

  const List = block.ordered ? "ol" : "ul";
  return (
    <div key={key}>
      {block.heading && (
        <p className="font-semibold text-navy">{block.heading}</p>
      )}
      <List
        className={cn(
          "space-y-1 pl-5",
          block.ordered ? "list-decimal" : "list-disc",
          block.heading && "mt-1",
        )}
      >
        {block.items.map(renderListItem)}
      </List>
    </div>
  );
};

/** One message in a ticket thread, styled by who wrote it. */
const TicketMessage = ({ message, className }: TicketMessageProps) => {
  const style = styles[message.kind];
  const MessageIcon = style.icon;

  return (
    <div className={className}>
      <p
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold tracking-wide uppercase",
          style.label,
        )}
      >
        <MessageIcon aria-hidden="true" className="size-4 shrink-0" />
        {message.label}
        {message.context && (
          <span className="font-normal tracking-normal text-navy/60 normal-case">
            ({message.context})
          </span>
        )}
      </p>
      <div
        className={cn(
          "mt-2 space-y-3 rounded-xl border p-4 text-sm leading-relaxed text-navy/80 sm:p-5",
          style.bubble,
        )}
      >
        {message.heading && (
          <p className="font-semibold text-navy">{message.heading}</p>
        )}
        {message.body.map(renderBlock)}
        {message.signature && message.signature.length > 0 && (
          <p className="text-navy/70">
            {message.signature.map((line, index) => (
              <span key={index} className="block">
                {line}
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
};

export default TicketMessage;
