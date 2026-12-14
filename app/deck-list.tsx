import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/supabase";

export async function DeckList() {
  await connection(); // render at request time, never at build
  const { data: decks, error } = await db()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false });

  if (error) return <p className="font-medium text-rule-red">Could not load decks. Refresh to try again.</p>;
  if (!decks?.length) return <p className="text-ink-soft">No decks yet. Name your first deck above.</p>;

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((d) => {
        const n = d.cards?.[0]?.count ?? 0;
        return (
          <li key={d.id}>
            <Link
              href={`/decks/${d.id}`}
              className="flex items-center justify-between rounded border border-line bg-card px-4 py-3 transition-colors hover:border-ink"
            >
              <span className="text-lg font-semibold">{d.name}</span>
              <span className="text-sm text-ink-soft">
                {n} card{n === 1 ? "" : "s"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
