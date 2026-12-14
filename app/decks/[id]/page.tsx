import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BoxRail } from "@/app/box-rail";
import { boxColor } from "@/lib/boxes";
import { db } from "@/lib/supabase";
import { AddCardForm } from "./add-card-form";

async function DeckView({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const supabase = db();
  const { data: deck } = await supabase.from("decks").select("id, name").eq("id", id).maybeSingle();
  if (!deck) notFound();

  const { data: cards } = await supabase
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", id)
    .order("created_at", { ascending: true });

  const list = cards ?? [];
  const counts = [1, 2, 3, 4, 5].map((b) => list.filter((c) => c.box === b).length);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link href="/" className="text-sm font-medium text-ink-soft underline underline-offset-4">
          All decks
        </Link>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">{deck.name}</h1>
        <p className="mt-1 text-ink-soft">
          {list.length === 0 ? "No cards yet." : `${list.length} card${list.length === 1 ? "" : "s"}`}
        </p>
      </div>

      {list.length > 0 ? (
        <Link href={`/decks/${deck.id}/study`} className="w-fit rounded bg-ink px-6 py-3 text-lg font-semibold text-white">
          Study this deck
        </Link>
      ) : (
        <p className="font-medium text-ink-soft">Add cards first, then you can study.</p>
      )}

      <BoxRail counts={counts} />

      <AddCardForm deckId={deck.id} />

      <ul className="flex flex-col gap-2">
        {list.map((c) => (
          <li key={c.id} className="flex items-start gap-3 rounded border border-line bg-card px-4 py-3">
            <span
              className="mt-1 shrink-0 rounded px-2 py-0.5 text-xs font-bold text-white"
              style={{ background: boxColor(c.box) }}
            >
              Box {c.box}
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lg">{c.front}</p>
              <p className="font-serif text-ink-soft">{c.back}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="text-ink-soft">Loading deck...</p>}>
      <DeckView params={params} />
    </Suspense>
  );
}
