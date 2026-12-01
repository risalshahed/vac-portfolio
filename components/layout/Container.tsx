import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  as?: "div" | "section" | "header" | "footer" | "nav";
  size?: "default" | "narrow";
  className?: string;
  children: ReactNode;
};

const Container = ({
  as: Tag = "div",
  size = "default",
  className,
  children,
}: ContainerProps) => {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        size === "default" ? "max-w-6xl" : "max-w-3xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
};

export default Container;
