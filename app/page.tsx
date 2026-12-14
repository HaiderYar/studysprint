import { Suspense } from "react";
import { CreateDeckForm } from "./create-deck-form";
import { DeckList } from "./deck-list";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-8 px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">StudySprint</h1>
      <CreateDeckForm />
      <section>
        <h2 className="mb-3 text-lg font-medium">Decks</h2>
        <Suspense fallback={<p className="text-zinc-500">Loading decks...</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
