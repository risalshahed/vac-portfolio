import type { ComponentPropsWithoutRef } from "react";
import { ChevronDown } from "lucide-react";
import Field, {
  controlClasses,
  fieldIds,
  type FieldBaseProps,
} from "@/components/ui/Field";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types/content";

type SelectProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"select">, "id" | "name" | "children"> & {
    options: SelectOption[];
    /** Renders an empty first option, e.g. "Choose one". */
    placeholder?: string;
    wrapperClassName?: string;
  };

const Select = ({
  label,
  id,
  name,
  hint,
  error,
  labelSuffix,
  options,
  placeholder,
  className,
  wrapperClassName,
  defaultValue,
  ...rest
}: SelectProps) => {
  const selectId = id ?? name;
  const { hintId, errorId, describedBy } = fieldIds(selectId, hint, error);

  return (
    <Field
      id={selectId}
      label={label}
      labelSuffix={labelSuffix}
      hint={hint}
      hintId={hintId}
      error={error}
      errorId={errorId}
      className={wrapperClassName}
    >
      <div className="relative">
        <select
          id={selectId}
          name={name}
          defaultValue={defaultValue ?? (placeholder ? "" : undefined)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={controlClasses(
            Boolean(error),
            cn("appearance-none pr-10", className),
          )}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-navy/60"
        />
      </div>
    </Field>
  );
};

export default Select;
