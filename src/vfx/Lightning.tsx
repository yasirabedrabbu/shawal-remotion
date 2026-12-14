import React from "react";
import { AbsoluteFill } from "remotion";
import { lineStart } from "../lib/timeline";
import { hash } from "../lib/ease";

/** Returns flash intensity 0..1 at time t for strikes anchored at line starts. */
export const lightningAt = (t: number, lines: number[] | undefined): { a: number; bolt: number; seed: number } => {
  if (!lines) return { a: 0, bolt: 0, seed: 0 };
  for (const l of lines) {
    const s = lineStart(l, 0.35), d = t - s;
    if (d >= 0 && d < 0.9) {
      const a = d < 0.08 ? d / 0.08 : d < 0.16 ? 0.35 : d < 0.22 ? 0.9 : Math.max(0, 0.9 * (1 - (d - 0.22) / 0.55));
      return { a, bolt: d < 0.4 ? 1 : 0, seed: l };
    }
  }
  return { a: 0, bolt: 0, seed: 0 };
};

export const Lightning: React.FC<{ a: number; bolt: number; seed: number }> = ({ a, bolt, seed }) => {
  if (a <= 0.01) return null;
  let x = 300 + hash(seed) * 500, y = 0;
  let d = `M ${x} ${y}`;
  for (let i = 0; i < 9; i++) { x += (hash(seed * 3 + i) - 0.5) * 140; y += 80 + hash(seed + i * 7) * 60; d += ` L ${x} ${y}`; }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "#dbe8ff", opacity: a * 0.55, mixBlendMode: "screen" }} />
      {bolt > 0 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d={d} stroke="#fff" strokeWidth={8} fill="none" opacity={a} style={{ filter: "drop-shadow(0 0 18px #9cc4ff)" }} /></svg>}
    </AbsoluteFill>
  );
};