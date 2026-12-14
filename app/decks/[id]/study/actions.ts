"use server";

import { revalidatePath } from "next/cache";
import { nextBox } from "@/lib/domain";
import { db } from "@/lib/supabase";

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

// The new box is computed from the stored box, never from a value sent by the client.
export async function recordAnswer(deckId: string, cardId: string, correct: boolean): Promise<AnswerResult> {
  const supabase = db();
  const { data: card, error } = await supabase
    .from("cards")
    .select("box")
    .eq("id", cardId)
    .eq("deck_id", deckId)
    .maybeSingle();
  if (error || !card) return { ok: false, error: "Could not find that card. Refresh and try again." };

  const box = nextBox(card.box, correct);
  const { error: updateError } = await supabase.from("cards").update({ box }).eq("id", cardId);
  if (updateError) return { ok: false, error: "Could not save your answer. Try again." };

  revalidatePath(`/decks/${deckId}`);
  return { ok: true, box };
}
