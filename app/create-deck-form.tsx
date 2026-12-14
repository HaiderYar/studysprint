"use client";

import { useActionState } from "react";
import { createDeck, type DeckFormState } from "./actions";

export function CreateDeckForm() {
  const [state, action, pending] = useActionState<DeckFormState, FormData>(createDeck, {});
  return (
    <form action={action} className="flex flex-col gap-2">
      <label htmlFor="name" className="font-semibold">
        Name a new deck
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          name="name"
          defaultValue={state.name ?? ""}
          placeholder="Spanish verbs"
          className="min-w-0 flex-1 rounded border border-line bg-card px-3 py-2 text-lg"
        />
        <button disabled={pending} className="rounded bg-ink px-5 py-2 font-semibold text-white disabled:opacity-50">
          {pending ? "Creating..." : "Create deck"}
        </button>
      </div>
      <p role="alert" className="min-h-5 text-sm font-medium text-rule-red">
        {state.error}
      </p>
    </form>
  );
}
