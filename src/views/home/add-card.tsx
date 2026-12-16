import { EMPTY_CARD } from "@/data";
import { cardFace } from "@/lib";
import CardPreview from "./card-preview";

export default function AddCard() {
  return (
    <div className="relative mx-auto max-w-360 lg:grid lg:min-h-dvh lg:grid-cols-[11.39%_37.57%_8.82%_23.8125rem] lg:items-center">
      <CardPreview face={cardFace(EMPTY_CARD)} />
    </div>
  );
}
