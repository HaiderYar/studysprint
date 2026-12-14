import { Suspense } from "react";
import { CreateDeckForm } from "./create-deck-form";
import { DeckList } from "./deck-list";

export default function Home() {
  return (
    <main className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Your decks</h1>
        <p className="mt-1 text-ink-soft">Cards you miss come back first. Cards you know move to later boxes.</p>
      </div>
      <CreateDeckForm />
      <section aria-labelledby="decks-heading">
        <h2 id="decks-heading" className="mb-3 text-lg font-semibold">
          All decks
        </h2>
        <Suspense fallback={<p className="text-ink-soft">Loading decks...</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
