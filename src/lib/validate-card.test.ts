import { EMPTY_CARD, type CardDetails } from "@/data";
import { describe, expect, it } from "vite-plus/test";
import { CARD_ERRORS, validateCard } from "./validate-card";

const VALID_CARD: CardDetails = {
  holder: "Felicia Leire",
  number: "9591 6489 6389 1011",
  month: "09",
  year: "26",
  cvc: "123",
};

function errorFor(field: keyof CardDetails, value: string) {
  return validateCard({ ...VALID_CARD, [field]: value })[field];
}

describe("validateCard", () => {
  it("accepts a complete card", () => {
    expect(validateCard(VALID_CARD)).toEqual({});
  });

  it("reports every blank field in form order", () => {
    const errors = validateCard(EMPTY_CARD);

    expect(Object.keys(errors)).toEqual([
      "holder",
      "number",
      "month",
      "year",
      "cvc",
    ]);
    expect(new Set(Object.values(errors))).toEqual(
      new Set([CARD_ERRORS.blank]),
    );
  });

  it.each(["holder", "number", "month", "year", "cvc"] as const)(
    "treats whitespace in the %s field as blank",
    (field) => {
      expect(errorFor(field, "  ")).toBe(CARD_ERRORS.blank);
    },
  );

  it.each([
    ["9591 6489 6389 101E", CARD_ERRORS.numbersOnly],
    ["9591-6489-6389-1011", CARD_ERRORS.numbersOnly],
    ["9591 6489 6389 101", CARD_ERRORS.numberLength],
    ["9591", CARD_ERRORS.numberLength],
    ["9591648963891011", undefined],
    [" 9591 6489 6389 1011 ", undefined],
  ])("checks the number %j", (number, expected) => {
    expect(errorFor("number", number)).toBe(expected);
  });

  it.each([
    ["0", CARD_ERRORS.format],
    ["00", CARD_ERRORS.format],
    ["1", undefined],
    ["01", undefined],
    ["09", undefined],
    ["12", undefined],
    ["13", CARD_ERRORS.format],
    ["1a", CARD_ERRORS.format],
  ])("checks the month %j", (month, expected) => {
    expect(errorFor("month", month)).toBe(expected);
  });

  it.each([
    ["2", CARD_ERRORS.format],
    ["00", undefined],
    ["26", undefined],
    ["2a", CARD_ERRORS.format],
  ])("checks the year %j", (year, expected) => {
    expect(errorFor("year", year)).toBe(expected);
  });

  it.each([
    ["12", CARD_ERRORS.format],
    ["123", undefined],
    ["1234", CARD_ERRORS.format],
    ["12a", CARD_ERRORS.format],
  ])("checks the CVC %j", (cvc, expected) => {
    expect(errorFor("cvc", cvc)).toBe(expected);
  });

  it("accepts any non-blank holder name", () => {
    expect(errorFor("holder", "X Æ A-12")).toBeUndefined();
  });
});
