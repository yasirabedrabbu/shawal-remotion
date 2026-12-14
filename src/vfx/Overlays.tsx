import React from "react";
import { AbsoluteFill } from "remotion";
import { hash, clamp } from "../lib/ease";

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.55 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`, pointerEvents: "none" }} />
);

export const Dust: React.FC<{ t: number; color?: string; n?: number }> = ({ t, color = "#fff", n = 28 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {Array.from({ length: n }).map((_, i) => {
      const x = (hash(i) * 1200 + Math.sin(t * 0.4 + i) * 40 + t * 8) % 1120;
      const y = 1920 - ((hash(i + 9) * 2000 + t * (14 + hash(i + 3) * 24)) % 2000);
      return <circle key={i} cx={x} cy={y} r={1.4 + hash(i + 4) * 2.4} fill={color} opacity={0.12 + hash(i + 7) * 0.2} />;
    })}
  </svg>
);

export const Grade: React.FC<{ color: string; alpha: number }> = ({ color, alpha }) => (
  <AbsoluteFill style={{ background: color, opacity: alpha, mixBlendMode: "multiply", pointerEvents: "none" }} />
);

/** Old-film look for the flashback: warm wash, scratches, flicker. */
export const FilmLook: React.FC<{ t: number; v: number }> = ({ t, v }) => {
  if (v <= 0.01) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: v }}>
      <AbsoluteFill style={{ background: "rgba(120,80,30,0.28)", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: `rgba(255,230,180,${0.05 + 0.04 * Math.sin(t * 40)})`, mixBlendMode: "screen" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 4 }).map((_, i) => {
          const on = hash(Math.floor(t * 12) + i * 31) > 0.5;
          const x = hash(Math.floor(t * 12) * 3 + i) * 1080;
          return on ? <line key={i} x1={x} y1={0} x2={x + 3} y2={1920} stroke="#fff" strokeWidth={1.5} opacity={0.18} /> : null;
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Flash: React.FC<{ a: number; color?: string }> = ({ a, color = "#fff" }) =>
  a > 0.01 ? <AbsoluteFill style={{ background: color, opacity: clamp(a), pointerEvents: "none" }} /> : null;