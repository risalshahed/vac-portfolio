import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = {
  tone?: "primary" | "navy" | "neutral";
  className?: string;
  children: ReactNode;
};

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  primary: "bg-primary/10 text-primary-dark",
  navy: "bg-navy text-white",
  neutral: "bg-surface text-navy/80 ring-1 ring-navy/10 ring-inset",
};

const Badge = ({ tone = "primary", className, children }: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
