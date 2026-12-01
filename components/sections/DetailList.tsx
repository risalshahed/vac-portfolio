import Icon from "@/components/ui/Icon";
import { filled, isFilled } from "@/lib/content";
import { cn } from "@/lib/utils";

type DetailListProps = {
  /** id for the h3, also labels the list. */
  id: string;
  title: string;
  /** Optional sentence between the heading and the list. */
  intro?: string;
  items: string[];
  /** "escalate" marks items handed back to the client. */
  marker?: "check" | "escalate" | "outcome";
  /** Match the surrounding outline: h2 at page level, h4 inside a card under an h3. */
  as?: "h2" | "h3" | "h4";
  headingClassName?: string;
  className?: string;
};

const markers: Record<NonNullable<DetailListProps["marker"]>, string> = {
  check: "CircleCheck",
  escalate: "CornerUpRight",
  outcome: "TrendingUp",
};

const DetailList = ({
  id,
  title,
  intro,
  items,
  marker = "check",
  as: Heading = "h3",
  headingClassName,
  className,
}: DetailListProps) => {
  const visible = filled(items);
  if (visible.length === 0 || !isFilled(title)) return null;

  return (
    <div className={className}>
      <Heading
        id={id}
        className={cn("text-lg font-semibold text-navy", headingClassName)}
      >
        {title}
      </Heading>
      {isFilled(intro) && (
        <p className="mt-2 leading-relaxed text-navy/75">{intro}</p>
      )}
      <ul aria-labelledby={id} className="mt-4 flex flex-col gap-3">
        {visible.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <Icon
              name={markers[marker]}
              className={cn(
                "mt-0.5 size-5 shrink-0",
                marker === "escalate" ? "text-navy/60" : "text-primary",
              )}
            />
            <span className="leading-relaxed text-navy/80">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DetailList;
