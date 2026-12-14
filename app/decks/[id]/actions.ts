"use server";

import { revalidatePath } from "next/cache";
import { validateCard } from "@/lib/domain";
import { db } from "@/lib/supabase";

export type CardFormState = { error?: string; front?: string; back?: string; saved?: number };

export async function createCard(
  deckId: string,
  prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");
  const result = validateCard(front, back);
  if (!result.ok) return { error: result.error, front, back };

  const { error } = await db().from("cards").insert({ deck_id: deckId, ...result.value });
  if (error) return { error: "Could not save the card. Try again.", front, back };

  revalidatePath(`/decks/${deckId}`);
  return { saved: (prev.saved ?? 0) + 1 };
}
