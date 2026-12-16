import { EMPTY_CARD } from "@/data";
import { describe, expect, it } from "vite-plus/test";
import { cardFace } from "./card";

describe("cardFace", () => {
  it("shows the placeholder card before anything is typed", () => {
    expect(cardFace(EMPTY_CARD)).toEqual({
      name: "Jane Appleseed",
      number: "0000 0000 0000 0000",
      month: "00",
      year: "00",
      cvc: "000",
    });
  });

  it.each([
    ["", "0000 0000 0000 0000"],
    ["9", "9000 0000 0000 0000"],
    ["9591", "9591 0000 0000 0000"],
    ["95916", "9591 6000 0000 0000"],
    ["9591 6489 6389 1011", "9591 6489 6389 1011"],
    ["9591648963891011", "9591 6489 6389 1011"],
    ["  9591   6489 ", "9591 6489 0000 0000"],
    ["9591 6489 6389 101E", "9591 6489 6389 101E"],
    ["95916489638910119999", "9591 6489 6389 1011"],
  ])("groups the number %j as %j", (number, expected) => {
    expect(cardFace({ ...EMPTY_CARD, number }).number).toBe(expected);
  });

  it.each([
    ["", "00"],
    ["9", "09"],
    ["09", "09"],
    ["12", "12"],
  ])("pads the expiry part %j to %j", (part, expected) => {
    const face = cardFace({ ...EMPTY_CARD, month: part, year: part });

    expect(face.month).toBe(expected);
    expect(face.year).toBe(expected);
  });

  it.each([
    ["", "000"],
    ["1", "100"],
    ["12", "120"],
    ["123", "123"],
  ])("fills the CVC %j from the left as %j", (cvc, expected) => {
    expect(cardFace({ ...EMPTY_CARD, cvc }).cvc).toBe(expected);
  });

  it.each([
    ["", "Jane Appleseed"],
    ["   ", "Jane Appleseed"],
    ["Felicia Leire", "Felicia Leire"],
    ["  Felicia Leire  ", "Felicia Leire"],
  ])("shows the name %j as %j", (name, expected) => {
    expect(cardFace({ ...EMPTY_CARD, name }).name).toBe(expected);
  });
});
