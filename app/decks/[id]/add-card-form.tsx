"use client";

import { useActionState } from "react";
import { createCard, type CardFormState } from "./actions";

const field =
  "w-full resize-none bg-transparent font-serif text-lg leading-8 outline-none placeholder:text-ink-soft/60";

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, action, pending] = useActionState<CardFormState, FormData>(
    createCard.bind(null, deckId),
    {},
  );
  return (
    <form action={action} className="index-card flex flex-col gap-3 p-5">
      <div>
        <label htmlFor="front" className="text-sm font-semibold text-ink-soft">
          Front (question)
        </label>
        <textarea
          id="front"
          name="front"
          rows={2}
          key={`f${state.saved ?? 0}`}
          defaultValue={state.front ?? ""}
          placeholder="What is the capital of Australia?"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="back" className="text-sm font-semibold text-ink-soft">
          Back (answer)
        </label>
        <textarea
          id="back"
          name="back"
          rows={2}
          key={`b${state.saved ?? 0}`}
          defaultValue={state.back ?? ""}
          placeholder="Canberra"
          className={field}
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <p role="alert" className="text-sm font-medium text-rule-red">
          {state.error}
        </p>
        <button
          disabled={pending}
          className="rounded bg-ink px-4 py-2 font-semibold text-white disabled:opacity-50"
        >
          {pending ? "Adding..." : "Add card"}
        </button>
      </div>
    </form>
  );
}
