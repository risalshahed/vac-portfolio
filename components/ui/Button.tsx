import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { uiText } from "@/content/site";
import { isExternalUrl } from "@/lib/content";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = BaseProps & {
  href: string;
  /** Force new-tab behaviour; auto-detected for http(s) URLs. */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, keyof BaseProps | "href">;

type NativeButtonProps = BaseProps & {
  href?: undefined;
  external?: never;
} & Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps>;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  secondary:
    "border border-navy/20 bg-white text-navy hover:border-primary hover:bg-primary/5 hover:text-primary-dark",
  ghost: "text-primary-dark hover:bg-primary/10 hover:text-primary-darker",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm sm:text-base",
  lg: "h-12 px-6 text-base",
};

export const buttonClasses = ({
  variant = "primary",
  size = "md",
  className,
}: Pick<BaseProps, "variant" | "size" | "className">) => {
  return cn(base, variants[variant], sizes[size], className);
};

const Button = (props: ButtonProps) => {
  if (props.href !== undefined) {
    const { variant, size, className, children, href, external, ...rest } =
      props;
    const classes = buttonClasses({ variant, size, className });
    const opensNewTab = external ?? isExternalUrl(href);
    const isPlainAnchor = opensNewTab || /^(mailto|tel):/i.test(href);

    if (isPlainAnchor) {
      return (
        <a
          href={href}
          className={classes}
          {...(opensNewTab && { target: "_blank", rel: "noopener noreferrer" })}
          {...rest}
        >
          {children}
          {opensNewTab && (
            <span className="sr-only">{uiText.opensInNewTab}</span>
          )}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const {
    variant,
    size,
    className,
    children,
    type = "button",
    ...rest
  } = props;

  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
