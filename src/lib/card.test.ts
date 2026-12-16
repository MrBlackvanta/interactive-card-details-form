import { EMPTY_CARD } from "@/data";
import { describe, expect, it } from "vite-plus/test";
import { cardFace, groupCardNumber } from "./card";

describe("cardFace", () => {
  it("shows the placeholder card before anything is typed", () => {
    expect(cardFace(EMPTY_CARD)).toEqual({
      holder: "Jane Appleseed",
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
  ])("shows the holder %j as %j", (holder, expected) => {
    expect(cardFace({ ...EMPTY_CARD, holder }).holder).toBe(expected);
  });
});

describe("groupCardNumber", () => {
  it.each([
    ["", 0, "", 0],
    ["1", 1, "1", 1],
    ["1234", 4, "1234", 4],
    ["12345", 5, "1234 5", 6],
    ["1234 56789", 10, "1234 5678 9", 11],
    ["1234567890123456", 16, "1234 5678 9012 3456", 19],
    ["1234 5678 9012 34567", 20, "1234 5678 9012 3456", 19],
    ["1234 5678 9012 345E", 19, "1234 5678 9012 345E", 19],
  ])("formats %j typed at the end as %j", (typed, caret, value, expected) => {
    expect(groupCardNumber(typed, caret)).toEqual({ value, caret: expected });
  });

  it.each([
    ["insert in the first group", "12934 5678", 3, "1293 4567 8", 3],
    ["insert just before a space", "12349 5678", 5, "1234 9567 8", 6],
    ["insert just after a space", "1234 95678", 6, "1234 9567 8", 6],
    ["delete the first digit", "234 5678", 0, "2345 678", 0],
    ["backspace over a space", "12345678", 4, "1234 5678", 4],
    ["delete mid-group", "124 5678", 2, "1245 678", 2],
    [
      "paste over the whole value",
      "9591648963891011",
      16,
      "9591 6489 6389 1011",
      19,
    ],
  ])("keeps the caret on %s", (_, typed, caret, value, expected) => {
    expect(groupCardNumber(typed, caret)).toEqual({ value, caret: expected });
  });
});
