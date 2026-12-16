import { AddCard } from "@/views/home";

export default function Home() {
  return (
    <main className="relative grow">
      <h1 className="sr-only">Add a payment card</h1>
      <div className="absolute inset-y-0 left-0 hidden w-[max(33.54%,50%-237px)] v-bg-main-desktop lg:block" />
      <AddCard />
    </main>
  );
}
