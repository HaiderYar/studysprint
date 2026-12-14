import { BOX_COLORS } from "@/lib/boxes";

// Five compartments: where every card in the deck currently sits.
export function BoxRail({ counts }: { counts: number[] }) {
  return (
    <ol className="grid grid-cols-5 gap-2" aria-label="Cards per box">
      {BOX_COLORS.map((color, i) => (
        <li key={color} className="rounded border border-line bg-card p-2" style={{ borderTop: `4px solid ${color}` }}>
          <div className="text-xs font-semibold text-ink-soft">Box {i + 1}</div>
          <div className="text-2xl font-bold leading-tight">{counts[i] ?? 0}</div>
        </li>
      ))}
    </ol>
  );
}
