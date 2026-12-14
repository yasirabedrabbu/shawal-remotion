import React from "react";
import type { PopText } from "../types";
import { lineStart } from "../lib/timeline";
import { clamp, easeOutBack } from "../lib/ease";
import { FONT_DISPLAY } from "../lib/fonts";

/** Comic onomatopoeia / reaction words that pop in with a bounce. */
export const PopTexts: React.FC<{ pops: PopText[]; t: number }> = ({ pops, t }) => (
  <>
    {pops.map((p, i) => {
      const s = lineStart(p.line, p.off ?? 0), age = t - s, dur = p.dur ?? 1.4;
      if (age < 0 || age > dur) return null;
      const sc = easeOutBack(age / 0.22) * (1 + Math.sin(age * 18) * 0.03 * (1 - age / dur));
      const op = 1 - clamp((age - (dur - 0.3)) / 0.3);
      return (
        <div key={i} style={{ position: "absolute", left: p.x, top: p.y, transform: `translate(-50%,-50%) rotate(${p.rot ?? -6}deg) scale(${sc})`, opacity: op, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: p.size ?? 120, color: p.color ?? "#ffe14a", WebkitTextStroke: "10px #1a1020", paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.35)", whiteSpace: "nowrap" }}>
          {p.text}
        </div>
      );
    })}
  </>
);