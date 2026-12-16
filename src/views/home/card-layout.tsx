import type { CardDetails } from "@/data";
import type { ReactNode } from "react";
import CardPreview from "./card-preview";

type CardLayoutProps = {
  face: CardDetails;
  children: ReactNode;
};

export default function CardLayout({ face, children }: CardLayoutProps) {
  return (
    <>
      <div className="absolute inset-y-0 left-0 hidden w-[max(33.54%,50%-237px)] v-bg-main-desktop lg:block" />
      <div className="relative mx-auto max-w-360 lg:grid lg:min-h-dvh lg:grid-cols-[11.39%_37.57%_8.82%_23.8125rem] lg:items-center">
        <CardPreview face={face} />
        <div className="mx-auto mt-12 mb-11.25 w-[min(100%-3rem,23.8125rem)] lg:col-start-4 lg:m-0 lg:w-auto">
          {children}
        </div>
      </div>
    </>
  );
}
