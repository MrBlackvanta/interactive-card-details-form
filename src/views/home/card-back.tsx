import type { CardDetails } from "@/data";

type CardBackProps = Pick<CardDetails, "cvc">;

export default function CardBack({ cvc }: CardBackProps) {
  return (
    <div className="@container absolute top-0 right-0 aspect-447/245 w-[83.38%] v-bg-card-back lg:top-auto lg:bottom-0 lg:w-[82.62%]">
      <p className="absolute top-[calc(23cqw+8px)] right-[12.75cqw] mr-[-0.143em] text-card-meta tracking-card text-white">
        {cvc}
      </p>
    </div>
  );
}
