import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FieldBaseProps = {
  label: string;
  /** Defaults to `name`. */
  id?: string;
  name: string;
  hint?: string;
  error?: string;
  /** Shown after the label, e.g. "(optional)". */
  labelSuffix?: string;
};

export const fieldIds = (id: string, hint?: string, error?: string) => {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return { hintId, errorId, describedBy };
};

export const controlClasses = (hasError: boolean, className?: string) => {
  return cn(
    "block w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-navy shadow-xs transition-colors placeholder:text-navy/65",
    "focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/40",
    "disabled:cursor-not-allowed disabled:bg-surface disabled:opacity-70",
    hasError ? "border-red-700" : "border-navy/20 hover:border-navy/40",
    className,
  );
};

type FieldProps = {
  id: string;
  label: string;
  labelSuffix?: string;
  hintId?: string;
  hint?: string;
  errorId?: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

const Field = ({
  id,
  label,
  labelSuffix,
  hintId,
  hint,
  errorId,
  error,
  className,
  children,
}: FieldProps) => {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        {labelSuffix && (
          <span className="ml-1 font-normal text-navy/70">{labelSuffix}</span>
        )}
      </label>
      {children}
      {hint && (
        <p id={hintId} className="text-sm text-navy/70">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
};

export default Field;
