import type { Ref } from "react";

type CardCompleteProps = {
  headingRef: Ref<HTMLHeadingElement>;
  onContinue: () => void;
};

export default function CardComplete({
  headingRef,
  onContinue,
}: CardCompleteProps) {
  return (
    <div className="text-center">
      <div className="mx-auto size-20 v-icon-complete" />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-8.75 mr-[-0.122em] text-display tracking-display uppercase outline-transparent"
      >
        Thank you!
      </h2>
      <p className="mt-4 text-body text-dark-grayish-violet">
        We’ve added your card details
      </p>
      <button type="button" onClick={onContinue} className="v-button mt-12">
        Continue
      </button>
    </div>
  );
}
