import { PLACEHOLDER_HOLDER, type CardDetails } from "@/data";

const GROUP_SIZE = 4;

export const HOLDER_MAX_LENGTH = 26;
export const NUMBER_LENGTH = 16;
export const CVC_LENGTH = 3;

function numberCharacters(typed: string) {
  return typed.replace(/\s/g, "").slice(0, NUMBER_LENGTH);
}

function groupInFours(characters: string) {
  return characters.match(/.{1,4}/g)?.join(" ") ?? "";
}

function spacesBefore(characterCount: number) {
  return Math.max(Math.ceil(characterCount / GROUP_SIZE) - 1, 0);
}

export const GROUPED_NUMBER_LENGTH =
  NUMBER_LENGTH + spacesBefore(NUMBER_LENGTH);

export function groupCardNumber(typed: string, caret: number) {
  const characters = numberCharacters(typed);
  const typedBeforeCaret = typed.slice(0, caret).replace(/\s/g, "").length;
  const keptBeforeCaret = Math.min(typedBeforeCaret, characters.length);

  return {
    value: groupInFours(characters),
    caret: keptBeforeCaret + spacesBefore(keptBeforeCaret),
  };
}

export function cardFace({
  holder,
  number,
  month,
  year,
  cvc,
}: CardDetails): CardDetails {
  return {
    holder: holder.trim() || PLACEHOLDER_HOLDER,
    number: groupInFours(numberCharacters(number).padEnd(NUMBER_LENGTH, "0")),
    month: month.padStart(2, "0"),
    year: year.padStart(2, "0"),
    cvc: cvc.padEnd(CVC_LENGTH, "0"),
  };
}
