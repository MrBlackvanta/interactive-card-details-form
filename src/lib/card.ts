import { PLACEHOLDER_NAME, type CardDetails } from "@/data";

const NUMBER_LENGTH = 16;
const CVC_LENGTH = 3;

function groupInFours(characters: string) {
  return characters.match(/.{1,4}/g)?.join(" ") ?? "";
}

function faceNumber(number: string) {
  const characters = number.replace(/\s/g, "").slice(0, NUMBER_LENGTH);
  return groupInFours(characters.padEnd(NUMBER_LENGTH, "0"));
}

export function cardFace({
  name,
  number,
  month,
  year,
  cvc,
}: CardDetails): CardDetails {
  return {
    name: name.trim() || PLACEHOLDER_NAME,
    number: faceNumber(number),
    month: month.padStart(2, "0"),
    year: year.padStart(2, "0"),
    cvc: cvc.padEnd(CVC_LENGTH, "0"),
  };
}
