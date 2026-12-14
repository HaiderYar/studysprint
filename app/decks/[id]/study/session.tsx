"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { boxColor } from "@/lib/boxes";
import { recordAnswer } from "./actions";

export type StudyCard = { id: string; front: string; back: string; box: number };

export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [gotIt, setGotIt] = useState(0);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  if (index >= cards.length) {
    return (
      <div className="index-card flex flex-col gap-4 p-8">
        <h1 className="text-3xl font-bold tracking-tight">Session done</h1>
        <p className="text-lg">
          You got {gotIt} of {cards.length} right. Missed cards are back in box 1 and come first next time.
        </p>
        <div className="flex gap-3">
          <Link href={`/decks/${deckId}`} className="rounded bg-ink px-4 py-2 font-semibold text-white">
            Back to deck
          </Link>
          <Link href={`/decks/${deckId}/study`} className="rounded border border-ink px-4 py-2 font-semibold">
            Study again
          </Link>
        </div>
      </div>
    );
  }

  const card = cards[index];

  function answer(correct: boolean) {
    setError(undefined);
    startTransition(async () => {
      const result = await recordAnswer(deckId, card.id, correct);
      if (!result.ok) return setError(result.error);
      if (correct) setGotIt((n) => n + 1);
      setFlipped(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>
          Card {index + 1} of {cards.length}
        </span>
        <span className="rounded px-2 py-0.5 text-white" style={{ background: boxColor(card.box) }}>
          Box {card.box}
        </span>
      </div>

      <div className="flip-scene">
        <div className="flip-card" data-flipped={flipped}>
          <div className="flip-face index-card flex min-h-64 items-center p-8" aria-hidden={flipped}>
            <p className="font-serif text-2xl leading-8">{card.front}</p>
          </div>
          <div className="flip-face flip-back index-card flex items-center p-8" aria-hidden={!flipped}>
            <p className="font-serif text-2xl leading-8">{card.back}</p>
          </div>
        </div>
      </div>

      <p role="alert" className="min-h-5 text-sm font-medium text-rule-red">
        {error}
      </p>

      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => answer(false)}
            disabled={pending}
            className="rounded bg-rule-red px-4 py-3 text-lg font-semibold text-white disabled:opacity-50"
          >
            Missed it
          </button>
          <button
            onClick={() => answer(true)}
            disabled={pending}
            className="rounded bg-ink px-4 py-3 text-lg font-semibold text-white disabled:opacity-50"
          >
            Got it
          </button>
        </div>
      ) : (
        <button onClick={() => setFlipped(true)} className="rounded border-2 border-ink px-4 py-3 text-lg font-semibold">
          Show answer
        </button>
      )}
    </div>
  );
}
