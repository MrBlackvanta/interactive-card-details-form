import type { CardErrors } from "@/data";
import type { ChangeEvent } from "react";

type ExpiryPart = "month" | "year";

type ExpiryFieldProps = Record<ExpiryPart, string> & {
  errors: Pick<CardErrors, ExpiryPart>;
  onChange: (part: ExpiryPart, value: string) => void;
};

type PartInputProps = {
  part: ExpiryPart;
  label: string;
  autoComplete: string;
  placeholder: string;
  value: string;
  invalid: boolean;
  onChange: (part: ExpiryPart, value: string) => void;
};

const ERROR_ID = "expiry-error";

function PartInput({
  part,
  label,
  invalid,
  onChange,
  ...inputProps
}: PartInputProps) {
  return (
    <>
      <label htmlFor={part} className="sr-only">
        {label}
      </label>
      <input
        {...inputProps}
        id={part}
        name={part}
        inputMode="numeric"
        maxLength={2}
        required
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? ERROR_ID : undefined}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(part, event.currentTarget.value)
        }
        className="v-field w-18 sm:w-20"
      />
    </>
  );
}

export default function ExpiryField({
  month,
  year,
  errors,
  onChange,
}: ExpiryFieldProps) {
  const error = errors.month ?? errors.year;

  return (
    <fieldset className="shrink-0">
      <legend className="v-label">Exp. Date (MM/YY)</legend>
      <div className="mt-2.25 flex gap-2 sm:gap-2.5">
        <PartInput
          part="month"
          label="Month"
          autoComplete="cc-exp-month"
          placeholder="MM"
          value={month}
          invalid={Boolean(errors.month)}
          onChange={onChange}
        />
        <PartInput
          part="year"
          label="Year"
          autoComplete="cc-exp-year"
          placeholder="YY"
          value={year}
          invalid={Boolean(errors.year)}
          onChange={onChange}
        />
      </div>
      {error && (
        <p id={ERROR_ID} className="v-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
