"use client";

import { useActionState } from "react";
import { createDeck, type DeckFormState } from "./actions";

export function CreateDeckForm() {
  const [state, action, pending] = useActionState<DeckFormState, FormData>(createDeck, {});
  return (
    <form action={action} className="flex flex-col gap-2">
      <label htmlFor="name" className="text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          name="name"
          defaultValue={state.name ?? ""}
          placeholder="e.g. Spanish verbs"
          className="flex-1 rounded border border-zinc-300 px-3 py-2"
        />
        <button
          disabled={pending}
          className="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating..." : "Create"}
        </button>
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
