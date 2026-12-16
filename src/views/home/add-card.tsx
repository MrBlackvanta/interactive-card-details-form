"use client";

import { CARD_FIELDS, EMPTY_CARD, type CardField } from "@/data";
import { cardFace, focusField } from "@/lib";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import CardComplete from "./card-complete";
import CardForm from "./card-form";
import CardPreview from "./card-preview";

export default function AddCard() {
  const [details, setDetails] = useState(EMPTY_CARD);
  const [isComplete, setIsComplete] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function updateDetail(field: CardField, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  function complete() {
    flushSync(() => setIsComplete(true));
    headingRef.current?.focus();
  }

  function startOver() {
    flushSync(() => {
      setDetails(EMPTY_CARD);
      setIsComplete(false);
    });
    focusField(formRef.current, CARD_FIELDS[0]);
  }

  return (
    <div className="relative mx-auto max-w-360 lg:grid lg:min-h-dvh lg:grid-cols-[11.39%_37.57%_8.82%_23.8125rem] lg:items-center">
      <CardPreview face={cardFace(details)} />
      <div className="mx-auto mt-12 mb-11.25 w-[min(100%-3rem,23.8125rem)] lg:col-start-4 lg:m-0 lg:w-auto">
        {isComplete ? (
          <CardComplete headingRef={headingRef} onContinue={startOver} />
        ) : (
          <CardForm
            ref={formRef}
            details={details}
            onChange={updateDetail}
            onComplete={complete}
          />
        )}
      </div>
    </div>
  );
}
