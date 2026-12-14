import { connection } from "next/server";
import { db } from "@/lib/supabase";

export async function DeckList() {
  await connection(); // render at request time, never at build
  const { data: decks, error } = await db()
    .from("decks")
    .select("id, name")
    .order("created_at", { ascending: false });

  if (error) return <p className="text-red-600">Could not load decks.</p>;
  if (!decks?.length) return <p className="text-zinc-500">No decks yet. Create one above.</p>;

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((d) => (
        <li key={d.id} className="rounded border border-zinc-200 px-4 py-3">
          {d.name}
        </li>
      ))}
    </ul>
  );
}
