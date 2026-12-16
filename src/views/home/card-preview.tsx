import type { CardDetails } from "@/data";
import CardBack from "./card-back";
import CardFront from "./card-front";

type CardPreviewProps = {
  face: CardDetails;
};

export default function CardPreview({ face }: CardPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className="overflow-x-clip px-4 pt-8 lg:col-start-2 lg:overflow-x-visible lg:p-0"
    >
      <div className="relative mx-auto aspect-343/251 max-w-134 lg:aspect-541/527 lg:max-w-none">
        <div className="absolute inset-x-[-50vw] -top-8 bottom-[17.13%] v-bg-main-mobile lg:hidden" />
        <div className="absolute inset-0 drop-shadow-card">
          <CardBack cvc={face.cvc} />
          <CardFront
            holder={face.holder}
            number={face.number}
            month={face.month}
            year={face.year}
          />
        </div>
      </div>
    </div>
  );
}
