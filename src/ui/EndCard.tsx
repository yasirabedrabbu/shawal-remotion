import React from "react";
import { FONT_DISPLAY } from "../lib/fonts";
import { easeOutBack } from "../lib/ease";
import { lineStart } from "../lib/timeline";

export const EndCard: React.FC<{ t: number }> = ({ t }) => {
  const age = t - lineStart(42, 0.2);
  if (age < 0) return null;
  const p = easeOutBack(age / 0.5), pulse = 1 + Math.sin(age * 7) * 0.04;
  const Pill: React.FC<{ bg: string; label: string; icon: React.ReactNode; dx: number }> = ({ bg, label, icon, dx }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 40px", borderRadius: 999, background: bg, border: "4px solid #12141c", boxShadow: "0 10px 0 rgba(0,0,0,.35)", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 60, color: "#12141c", transform: `translateX(${(1 - p) * dx}px) scale(${pulse})` }}>{icon}{label}</div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 210, display: "flex", justifyContent: "center", gap: 28 }}>
      <Pill bg="#ff5a7a" label="Like" dx={-600} icon={<svg width={56} height={56} viewBox="0 0 24 24" fill="#12141c"><path d="M12 21s-8-5.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.600-8 11-8 11z" /></svg>} />
      <Pill bg="#ffd43b" label="Follow" dx={600} icon={<svg width={56} height={56} viewBox="0 0 24 24" stroke="#12141c" strokeWidth={4} strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>} />
    </div>
  );
};