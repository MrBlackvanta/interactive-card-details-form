import {
  CARD_FIELDS,
  type CardDetails,
  type CardErrors,
  type CardField,
} from "@/data";
import { CVC_LENGTH, NUMBER_LENGTH } from "./card";

export const CARD_ERRORS = {
  blank: "Can’t be blank",
  numbersOnly: "Wrong format, numbers only",
  numberLength: `Must be ${NUMBER_LENGTH} digits`,
  format: "Wrong format",
} as const;

type FormatCheck = (value: string) => string | undefined;

function matches(pattern: RegExp): FormatCheck {
  return (value) => (pattern.test(value) ? undefined : CARD_ERRORS.format);
}

function checkNumber(number: string) {
  const characters = number.replace(/\s/g, "");
  if (!/^\d+$/.test(characters)) return CARD_ERRORS.numbersOnly;
  if (characters.length !== NUMBER_LENGTH) return CARD_ERRORS.numberLength;
}

const FORMAT_CHECKS: Partial<Record<CardField, FormatCheck>> = {
  number: checkNumber,
  month: matches(/^(0?[1-9]|1[0-2])$/),
  year: matches(/^\d{2}$/),
  cvc: matches(new RegExp(`^\\d{${CVC_LENGTH}}$`)),
};

export function validateCard(details: CardDetails): CardErrors {
  const errors: CardErrors = {};

  for (const field of CARD_FIELDS) {
    const value = details[field];
    const error = value.trim()
      ? FORMAT_CHECKS[field]?.(value)
      : CARD_ERRORS.blank;
    if (error) errors[field] = error;
  }

  return errors;
}
