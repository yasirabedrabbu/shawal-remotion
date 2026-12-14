import tl from "../data/generated/timeline.json";
import ls from "../data/generated/lipsync.json";
import type { TLine, Timeline } from "../types";

export const timeline = tl as unknown as Timeline;
const cuesM = (ls as { mouthCues: { start: number; end: number; value: string }[] }).mouthCues;

export const lineAt = (t: number): TLine | undefined =>
  timeline.lines.find((l) => t >= l.start - 0.02 && t <= l.end + 0.04);
export const lineStart = (i: number, off = 0) => timeline.lines[i].start + off;

export type MouthP = { open: number; wide: number; teeth: number; tongue: number };
const SHAPES: Record<string, MouthP> = {
  X: { open: 0.0, wide: 0.5, teeth: 0, tongue: 0 },
  A: { open: 0.0, wide: 0.45, teeth: 0, tongue: 0 },
  B: { open: 0.18, wide: 0.85, teeth: 1, tongue: 0 },
  C: { open: 0.6, wide: 0.65, teeth: 0.6, tongue: 0.3 },
  D: { open: 1.0, wide: 0.7, teeth: 0.5, tongue: 0.6 },
  E: { open: 0.45, wide: 0.25, teeth: 0.2, tongue: 0.2 },
  F: { open: 0.25, wide: 0.0, teeth: 0, tongue: 0 },
  G: { open: 0.2, wide: 0.7, teeth: 1, tongue: 0 },
  H: { open: 0.45, wide: 0.6, teeth: 0.5, tongue: 1 },
};
const shapeAt = (t: number): string => {
  let lo = 0, hi = cuesM.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (cuesM[m].start <= t) lo = m; else hi = m - 1; }
  return cuesM[lo]?.value ?? "X";
};
/** Rhubarb viseme params at time t (seconds), eased across ~50ms for smooth tweening. */
export const mouthAt = (t: number): MouthP => {
  const cur = SHAPES[shapeAt(t)] ?? SHAPES.X;
  const prev = SHAPES[shapeAt(t - 0.06)] ?? SHAPES.X;
  const k = shapeAt(t) === shapeAt(t - 0.06) ? 1 : 0.55;
  return {
    open: prev.open + (cur.open - prev.open) * k,
    wide: prev.wide + (cur.wide - prev.wide) * k,
    teeth: prev.teeth + (cur.teeth - prev.teeth) * k,
    tongue: prev.tongue + (cur.tongue - prev.tongue) * k,
  };
};
export const CLOSED: MouthP = SHAPES.X;