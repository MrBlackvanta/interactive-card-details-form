import type { ComponentProps } from "react";

type TextFieldProps = Omit<ComponentProps<"input">, "id" | "className"> & {
  name: string;
  label: string;
  error?: string;
  className?: string;
};

export default function TextField({
  name,
  label,
  error,
  className,
  ...inputProps
}: TextFieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className={className}>
      <label htmlFor={name} className="v-label">
        {label}
      </label>
      <input
        {...inputProps}
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="mt-2.25 v-field w-full"
      />
      {error && (
        <p id={errorId} className="v-error">
          {error}
        </p>
      )}
    </div>
  );
}
