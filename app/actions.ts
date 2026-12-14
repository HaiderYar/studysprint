"use server";

import { revalidatePath } from "next/cache";
import { validateDeck } from "@/lib/domain";
import { db } from "@/lib/supabase";

export type DeckFormState = { error?: string; name?: string };

export async function createDeck(_prev: DeckFormState, formData: FormData): Promise<DeckFormState> {
  const raw = String(formData.get("name") ?? "");
  const result = validateDeck(raw);
  if (!result.ok) return { error: result.error, name: raw };

  const { error } = await db().from("decks").insert({ name: result.value });
  if (error) return { error: "Could not save the deck. Try again.", name: raw };

  revalidatePath("/");
  return {};
}
