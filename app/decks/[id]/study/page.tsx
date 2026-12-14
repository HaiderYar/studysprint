import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { orderForStudy } from "@/lib/domain";
import { db } from "@/lib/supabase";
import { StudySession } from "./session";

async function Study({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const supabase = db();
  const { data: deck } = await supabase.from("decks").select("id, name").eq("id", id).maybeSingle();
  if (!deck) notFound();

  const { data } = await supabase.from("cards").select("id, front, back, box, created_at").eq("deck_id", id);
  // Order is computed once, at session start, and the client steps through it.
  const cards = orderForStudy(data ?? []).map(({ id, front, back, box }) => ({ id, front, back, box }));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href={`/decks/${deck.id}`} className="text-sm font-medium text-ink-soft underline underline-offset-4">
          Back to {deck.name}
        </Link>
      </div>
      {cards.length === 0 ? (
        <div className="index-card flex flex-col gap-3 p-8">
          <h1 className="text-2xl font-bold">Add cards first</h1>
          <p className="text-ink-soft">This deck has no cards to study yet.</p>
          <Link href={`/decks/${deck.id}`} className="w-fit rounded bg-ink px-4 py-2 font-semibold text-white">
            Add cards
          </Link>
        </div>
      ) : (
        <StudySession deckId={deck.id} cards={cards} />
      )}
    </div>
  );
}

export default function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="text-ink-soft">Loading session...</p>}>
      <Study params={params} />
    </Suspense>
  );
}
