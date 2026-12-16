import type { CardDetails, CardField } from "./card.types";

export const PLACEHOLDER_HOLDER = "Jane Appleseed";

export const CARD_FIELDS: readonly CardField[] = [
  "holder",
  "number",
  "month",
  "year",
  "cvc",
];

export const EMPTY_CARD: CardDetails = {
  holder: "",
  number: "",
  month: "",
  year: "",
  cvc: "",
};
