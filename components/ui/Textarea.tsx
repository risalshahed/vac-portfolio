import type { ComponentPropsWithoutRef } from "react";
import Field, {
  controlClasses,
  fieldIds,
  type FieldBaseProps,
} from "@/components/ui/Field";
import { cn } from "@/lib/utils";

type TextareaProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"textarea">, "id" | "name"> & {
    wrapperClassName?: string;
  };

const Textarea = ({
  label,
  id,
  name,
  hint,
  error,
  labelSuffix,
  className,
  wrapperClassName,
  rows = 5,
  ...rest
}: TextareaProps) => {
  const textareaId = id ?? name;
  const { hintId, errorId, describedBy } = fieldIds(textareaId, hint, error);

  return (
    <Field
      id={textareaId}
      label={label}
      labelSuffix={labelSuffix}
      hint={hint}
      hintId={hintId}
      error={error}
      errorId={errorId}
      className={wrapperClassName}
    >
      <textarea
        id={textareaId}
        name={name}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={controlClasses(Boolean(error), cn("resize-y", className))}
        {...rest}
      />
    </Field>
  );
};

export default Textarea;
