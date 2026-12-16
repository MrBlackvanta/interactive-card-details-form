import { TextField } from "@/components/form";
import type { CardDetails, CardErrors, CardField } from "@/data";
import {
  CVC_LENGTH,
  GROUPED_NUMBER_LENGTH,
  HOLDER_MAX_LENGTH,
  focusField,
  groupCardNumber,
  validateCard,
} from "@/lib";
import { useState, type ChangeEvent, type Ref, type SubmitEvent } from "react";
import ExpiryField from "./expiry-field";

type CardFormProps = {
  ref: Ref<HTMLFormElement>;
  details: CardDetails;
  onChange: (field: CardField, value: string) => void;
  onComplete: () => void;
};

const NO_ERRORS: CardErrors = {};

export default function CardForm({
  ref,
  details,
  onChange,
  onComplete,
}: CardFormProps) {
  const [showErrors, setShowErrors] = useState(false);
  const errors = showErrors ? validateCard(details) : NO_ERRORS;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const [firstInvalid] = Object.keys(validateCard(details));
    if (!firstInvalid) {
      onComplete();
      return;
    }

    setShowErrors(true);
    focusField(event.currentTarget, firstInvalid);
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
      ref={ref}
      noValidate
      onSubmit={handleSubmit}
      className="grid content-start gap-5 sm:gap-6.5 lg:h-88"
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
