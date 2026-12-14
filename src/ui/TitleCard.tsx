import React from "react";
import { FONT_DISPLAY } from "../lib/fonts";
import { clamp, easeInOut, easeOut } from "../lib/ease";

export const TitleCard: React.FC<{ title: string; age: number }> = ({ title, age }) => {
  const dur = 2.8;
  if (age < 0 || age > dur) return null;
  const inP = easeOut(age / 0.5), outP = easeInOut((age - (dur - 0.5)) / 0.5);
  return (
    <div style={{ position: "absolute", left: 56, top: 170, transform: `translateX(${(1 - inP) * -700 - outP * 700}px)`, opacity: 1 - outP * 0.5 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(14,16,28,.82)", border: "3px solid #ffd43b", borderRadius: 22, padding: "16px 34px 16px 22px", boxShadow: "0 10px 0 rgba(0,0,0,.35)" }}>
        <div style={{ width: 14, height: 56, background: "#ffd43b", borderRadius: 7 }} />
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 54, color: "#fff" }}>{title}</div>
      </div>
    </div>
  );
};