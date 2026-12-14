import React from "react";
import { timeline } from "../lib/timeline";
import { FONT_BN } from "../lib/fonts";
import { SPEAKER_COLOR } from "../lib/theme";
import { clamp, easeOutBack } from "../lib/ease";

const NAME: Record<string, string> = { shawal: "শাওয়াল", chacha: "মজিদ চাচা", boy: "ছেলেটা", ma: "মা", boss: "মহাজন", boss2: "বড় সাহেব", buyer: "ক্রেতা", baba: "বাবা", girl: "মেয়েটা" };

/** Bangla captions straight from the SRT; active word is highlighted in the speaker's colour. */
export const Captions: React.FC<{ t: number }> = ({ t }) => {
  const idx = timeline.cues.findIndex((c, i) => t >= c.start && t < Math.max(c.end, (timeline.cues[i + 1]?.start ?? c.end) - 0.02) + 0.12);
  if (idx < 0) return null;
  const cue = timeline.cues[idx];
  const line = timeline.lines.find((l) => cue.start >= l.start - 0.05 && cue.start <= l.end);
  const sp = line?.speaker ?? "narrator";
  const hi = SPEAKER_COLOR[sp] ?? "#ffd43b";
  const age = t - cue.start;
  const pop = 0.94 + 0.06 * easeOutBack(age / 0.18);
  const words = cue.text.split(/\s+/);
  const wts = words.map((w) => Array.from(w).length + 1.5);
  const total = wts.reduce((a, b) => a + b, 0);
  const prog = clamp((t - cue.start) / Math.max(0.2, cue.end - cue.start));
  let acc = 0, active = words.length - 1;
  for (let i = 0; i < words.length; i++) { acc += wts[i]; if (prog * total <= acc) { active = i; break; } }
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1480, height: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", gap: 14, transform: `scale(${pop})`, opacity: clamp(age / 0.08) }}>
      {sp !== "narrator" && NAME[sp] && (
        <div style={{ fontFamily: FONT_BN, fontWeight: 700, fontSize: 34, color: "#12141c", background: hi, padding: "4px 22px", borderRadius: 999, boxShadow: "0 4px 0 rgba(0,0,0,.35)" }}>{NAME[sp]}</div>
      )}
      <div style={{ fontFamily: FONT_BN, fontWeight: 700, fontSize: 70, lineHeight: 1.28, textAlign: "center", color: "#fff", WebkitTextStroke: "11px rgba(10,10,20,.92)", paintOrder: "stroke fill", textShadow: "0 6px 14px rgba(0,0,0,.45)" }}>
        {words.map((w, i) => (
          <span key={i} style={{ color: i === active ? hi : "#fff", display: "inline-block", marginRight: 16, transform: i === active ? "scale(1.08)" : "scale(1)", transition: "none" }}>{w}</span>
        ))}
      </div>
    </div>
  );
};