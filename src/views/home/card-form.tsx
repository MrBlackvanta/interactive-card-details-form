import { TextField } from "@/components/form";
import type { CardDetails, CardErrors, CardField } from "@/data";
import {
  CVC_LENGTH,
  GROUPED_NUMBER_LENGTH,
  HOLDER_MAX_LENGTH,
  groupCardNumber,
  validateCard,
} from "@/lib";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import ExpiryField from "./expiry-field";

type CardFormProps = {
  details: CardDetails;
  onChange: (field: CardField, value: string) => void;
};

const NO_ERRORS: CardErrors = {};

export default function CardForm({ details, onChange }: CardFormProps) {
  const [showErrors, setShowErrors] = useState(false);
  const errors = showErrors ? validateCard(details) : NO_ERRORS;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowErrors(true);

    const [firstInvalid] = Object.keys(validateCard(details));
    if (!firstInvalid) return;

    const control = event.currentTarget.elements.namedItem(firstInvalid);
    if (control instanceof HTMLElement) control.focus();
  }

  function handleNumberChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const { value, caret } = groupCardNumber(
      input.value,
      input.selectionStart ?? input.value.length,
    );

    input.value = value;
    input.setSelectionRange(caret, caret);
    onChange("number", value);
  }

  function changeOf(field: CardField) {
    return (event: ChangeEvent<HTMLInputElement>) =>
      onChange(field, event.currentTarget.value);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mx-auto mt-12 mb-11.25 grid w-[min(100%-3rem,23.8125rem)] content-start gap-5 sm:gap-6.5 lg:col-start-4 lg:m-0 lg:h-88 lg:w-auto"
    >
      <TextField
        name="holder"
        label="Cardholder Name"
        placeholder="e.g. Jane Appleseed"
        autoComplete="cc-name"
        autoCapitalize="words"
        spellCheck={false}
        maxLength={HOLDER_MAX_LENGTH}
        required
        value={details.holder}
        error={errors.holder}
        onChange={changeOf("holder")}
      />
      <TextField
        name="number"
        label="Card Number"
        placeholder="e.g. 1234 5678 9123 0000"
        inputMode="numeric"
        autoComplete="cc-number"
        maxLength={GROUPED_NUMBER_LENGTH}
        required
        value={details.number}
        error={errors.number}
        onChange={handleNumberChange}
      />
      <div className="flex items-start gap-2.75 sm:gap-5">
        <ExpiryField
          month={details.month}
          year={details.year}
          errors={errors}
          onChange={onChange}
        />
        <TextField
          name="cvc"
          label="CVC"
          placeholder="e.g. 123"
          inputMode="numeric"
          autoComplete="cc-csc"
          maxLength={CVC_LENGTH}
          required
          value={details.cvc}
          error={errors.cvc}
          onChange={changeOf("cvc")}
          className="min-w-0 grow"
        />
      </div>
      <button type="submit" className="v-button mt-2 sm:mt-3.5">
        Confirm
      </button>
    </form>
  );
}
