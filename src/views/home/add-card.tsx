"use client";

import { EMPTY_CARD, type CardField } from "@/data";
import { cardFace } from "@/lib";
import { useState } from "react";
import CardForm from "./card-form";
import CardPreview from "./card-preview";

export default function AddCard() {
  const [details, setDetails] = useState(EMPTY_CARD);

  function updateDetail(field: CardField, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="relative mx-auto max-w-360 lg:grid lg:min-h-dvh lg:grid-cols-[11.39%_37.57%_8.82%_23.8125rem] lg:items-center">
      <CardPreview face={cardFace(details)} />
      <CardForm details={details} onChange={updateDetail} />
    </div>
  );
}
