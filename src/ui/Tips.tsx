import React from "react";
import { FONT_BN, FONT_DISPLAY } from "../lib/fonts";
import { easeOutBack, clamp } from "../lib/ease";
import { lineStart } from "../lib/timeline";

const Icon: React.FC<{ n: number }> = ({ n }) => (
  <svg width={96} height={96} viewBox="0 0 96 96" fill="none" stroke="#12141c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
    {n === 0 && (<g><path d="M 16 56 Q 30 36 50 44 L 74 44 Q 82 46 78 54 L 58 62 H 38" /><path d="M 10 50 V 74 H 28" /><path d="M 60 30 q 8 -14 18 0 q -10 14 -18 0z" fill="#12141c" /></g>)}
    {n === 1 && (<g><rect x={12} y={30} width={72} height={48} rx={10} /><circle cx={48} cy={54} r={14} /><path d="M 18 90 L 80 12" stroke="#c0392b" strokeWidth={8} /></g>)}
    {n === 2 && (<g><path d="M 26 78 L 62 42" /><path d="M 58 22 q 18 -6 22 12 l -10 4 l -8 -8 z" fill="#12141c" /><path d="M 20 70 l 10 10" /></g>)}
  </svg>
);

const TIPS = [
  { line: 38, bn: "১", text: "যা পারেন, হেইয়াই দেন" },
  { line: 39, bn: "২", text: "দান কইরা ছবি তুইলেন না" },
  { line: 40, bn: "৩", text: "নিজের হাতের কাম শেখেন" },
];
export const Tips: React.FC<{ t: number }> = ({ t }) => (
  <>
    {TIPS.map((c, i) => {
      const age = t - lineStart(c.line, 0.05);
      if (age < 0) return null;
      const p = easeOutBack(age / 0.5);
      return (
        <div key={i} style={{ position: "absolute", left: 80, width: 920, top: 150 + i * 205, height: 175, transform: `translateX(${(1 - p) * 900}px) rotate(${(i - 1) * 0.8}deg)`, opacity: clamp(age / 0.2), display: "flex", alignItems: "center", gap: 24, padding: "0 30px", borderRadius: 30, background: ["#ffd43b", "#7ee0ff", "#ff9f6b"][i], boxShadow: "0 12px 0 rgba(0,0,0,.35)", border: "4px solid #12141c" }}>
          <div style={{ width: 96, height: 96, borderRadius: 48, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", border: "4px solid #12141c", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 64, color: "#12141c" }}>{c.bn}</div>
          <div style={{ flex: 1, fontFamily: FONT_BN, fontWeight: 700, fontSize: 56, lineHeight: 1.2, color: "#12141c" }}>{c.text}</div>
          <Icon n={i} />
        </div>
      );
    })}
  </>
);