import {
  FileChartColumn,
  FileSpreadsheet,
  Inbox,
  MessageSquareText,
  ShoppingBag,
  Star,
  type LucideIcon,
} from "lucide-react";
import { isFilled } from "@/lib/content";
import { cn } from "@/lib/utils";
import type {
  HeroQueueChannel,
  HeroQueueStatus,
  HeroVisual as HeroVisualContent,
} from "@/types/content";

type HeroVisualProps = {
  content: HeroVisualContent;
  className?: string;
};

const channelIcons: Record<HeroQueueChannel, LucideIcon> = {
  inbox: Inbox,
  sms: MessageSquareText,
  reviews: Star,
  orders: ShoppingBag,
  data: FileSpreadsheet,
};

const statusStyles: Record<HeroQueueStatus, string> = {
  done: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  "in-progress": "bg-surface text-navy/75 ring-navy/15",
  escalated: "bg-primary-light text-primary-darker ring-primary/25",
};

// Headset-smiley brand mark, drawn inline so it stays crisp at small sizes.
const VacMark = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="size-5 text-primary"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
    <rect x="2.5" y="12" width="3.5" height="5.5" rx="1.5" />
    <rect x="18" y="12" width="3.5" height="5.5" rx="1.5" />
    <path d="M9 14.5a3.5 3.5 0 0 0 6 0" />
    <path d="M19.75 17.5c0 2-1.75 3.5-4.75 3.5h-1.5" />
  </svg>
);

const HeroVisual = ({ content, className }: HeroVisualProps) => {
  return (
    <figure
      aria-label={content.ariaLabel}
      className={cn("relative pb-8", className)}
    >
      <div className="rounded-xl border border-navy/10 bg-white shadow-xl shadow-navy/5">
        <div className="flex items-center justify-between gap-3 border-b border-navy/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary-light">
              <VacMark />
            </span>
            <p className="font-semibold text-navy">{content.title}</p>
          </div>
          <p className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-navy/75">
            {content.badge}
          </p>
        </div>

        <ul className="divide-y divide-navy/10 pb-6">
          {content.items.map((item, index) => {
            const Icon = channelIcons[item.channel];

            return (
              <li
                key={`${item.channel}-${index}`}
                className="flex items-start gap-3 px-5 py-3.5 motion-safe:animate-[hero-row-in_0.5s_ease-out_both]"
                style={{ animationDelay: `${150 + index * 120}ms` }}
              >
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-navy/80">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wide text-navy/65 uppercase">
                    {item.label}
                    {isFilled(item.tag) && (
                      <span className="font-medium normal-case">
                        {" · "}
                        {item.tag}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-navy">
                    {item.task}
                  </p>
                </div>
                <span
                  className={cn(
                    "mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset",
                    statusStyles[item.status],
                  )}
                >
                  {content.statusLabels[item.status]}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="absolute right-3 bottom-0 flex items-center gap-2.5 rounded-xl border border-navy/10 bg-white px-4 py-3 shadow-lg shadow-navy/10 sm:-right-4">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary-light text-primary-dark">
          <FileChartColumn aria-hidden="true" className="size-4" />
        </span>
        <p className="text-sm leading-tight">
          <span className="block font-semibold text-navy">
            {content.report.title}
          </span>
          <span className="block text-navy/70">{content.report.detail}</span>
        </p>
      </div>
    </figure>
  );
};

export default HeroVisual;
