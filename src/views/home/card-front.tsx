import type { CardDetails } from "@/data";

type CardFrontProps = Pick<CardDetails, "holder" | "number" | "month" | "year">;

export default function CardFront({
  holder,
  number,
  month,
  year,
}: CardFrontProps) {
  return (
    <div className="@container absolute bottom-0 left-0 aspect-447/245 w-[83.38%] v-bg-card-front lg:top-0 lg:bottom-auto lg:w-[82.62%]">
      <div className="flex h-full flex-col px-[7.16cqw] pt-[6.26cqw] pb-[calc(3.4cqw+11px)] text-white">
        <div className="aspect-84/47 w-[18.79cqw] v-card-logo" />
        <p className="mt-auto text-card-number tracking-display whitespace-nowrap">
          {number}
        </p>
        <p className="mt-[calc(5.3cqw+2px)] flex justify-between gap-[4cqw] text-card-meta tracking-card uppercase">
          <span className="truncate">{holder}</span>
          <span className="mr-[-0.143em] shrink-0">
            {month}/{year}
          </span>
        </p>
      </div>
    </div>
  );
}
