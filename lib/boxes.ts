export const BOX_COLORS = ["#d64045", "#e9a23b", "#9cbf4e", "#2fa39a", "#2f5da8"] as const;

export function boxColor(box: number): string {
  return BOX_COLORS[Math.min(Math.max(box, 1), 5) - 1];
}
