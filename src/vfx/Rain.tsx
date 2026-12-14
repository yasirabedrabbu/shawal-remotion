import React from "react";
import { hash } from "../lib/ease";

/** Procedural rain: two depth sheets + ground splashes. Deterministic in t => frame-exact on parallel chunks. */
export const Rain: React.FC<{ t: number; intensity: number }> = ({ t, intensity }) => {
  const sheet = (n: number, speed: number, len: number, w: number, op: number, seed: number) =>
    Array.from({ length: Math.floor(n * intensity) }).map((_, i) => {
      const x = hash(i + seed) * 1400 - 160;
      const y = ((t * speed + hash(i * 3 + seed) * 2400) % 2400) - 240;
      return <line key={i} x1={x} y1={y} x2={x - len * 0.22} y2={y + len} stroke="#d4e8ff" strokeWidth={w} strokeLinecap="round" opacity={op * (0.6 + hash(i + 77) * 0.4)} />;
    });
  const splashes = Array.from({ length: Math.floor(26 * intensity) }).map((_, i) => {
    const ph = (t * 2.4 + hash(i + 300)) % 1;
    const x = hash(i + 5) * 1200 - 60, y = 1440 + hash(i + 11) * 420;
    return <ellipse key={i} cx={x} cy={y} rx={4 + ph * 30} ry={1.5 + ph * 8} fill="none" stroke="#cfe6ff" strokeWidth={2} opacity={(1 - ph) * 0.6} />;
  });
  return (
    <svg style={{ position: "absolute", left: -120, top: -120 }} width={1320} height={2160} viewBox="-120 -120 1320 2160">
      {sheet(150, 1500, 70, 2, 0.35, 1)}
      {sheet(80, 2300, 130, 3.4, 0.5, 40)}
      {splashes}
    </svg>
  );
};