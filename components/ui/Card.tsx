import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  as?: "div" | "article" | "li";
  tone?: "white" | "surface";
  /** Adds a hover border for cards that wrap a link. */
  interactive?: boolean;
  className?: string;
  children: ReactNode;
};

const Card = ({
  as: Tag = "div",
  tone = "white",
  interactive = false,
  className,
  children,
}: CardProps) => {
  return (
    <Tag
      className={cn(
        "rounded-xl border border-navy/10 p-6 sm:p-8",
        tone === "white" ? "bg-white" : "bg-surface",
        interactive &&
          "relative transition-colors focus-within:border-primary hover:border-primary/60",
        className,
      )}
    >
      {children}
    </Tag>
  );
};

export default Card;
