import { EMPTY_CARD, SITE_NAME } from "@/data";
import { cardFace } from "@/lib";
import { CardLayout } from "@/views/home";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "There’s nothing at this address. Your card is waiting on the home page.";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Page not found`,
  description,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="relative grow">
      <CardLayout face={cardFace(EMPTY_CARD)}>
        <div className="text-center">
          <h1 className="mr-[-0.122em] text-display tracking-display text-balance uppercase">
            Page not found
          </h1>
          <p className="mt-4 text-body text-pretty text-dark-grayish-violet">
            {description}
          </p>
          <Link href="/" className="v-button mt-12">
            Back to your card
          </Link>
        </div>
      </CardLayout>
    </main>
  );
}
