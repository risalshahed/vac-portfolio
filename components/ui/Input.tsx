import type { ComponentPropsWithoutRef } from "react";
import Field, {
  controlClasses,
  fieldIds,
  type FieldBaseProps,
} from "@/components/ui/Field";

type InputProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"input">, "id" | "name"> & {
    wrapperClassName?: string;
  };

const Input = ({
  label,
  id,
  name,
  hint,
  error,
  labelSuffix,
  className,
  wrapperClassName,
  type = "text",
  ...rest
}: InputProps) => {
  const inputId = id ?? name;
  const { hintId, errorId, describedBy } = fieldIds(inputId, hint, error);

  return (
    <Field
      id={inputId}
      label={label}
      labelSuffix={labelSuffix}
      hint={hint}
      hintId={hintId}
      error={error}
      errorId={errorId}
      className={wrapperClassName}
    >
      <input
        id={inputId}
        name={name}
        type={type}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={controlClasses(Boolean(error), className)}
        {...rest}
      />
    </Field>
  );
};

export default Input;
