import React from "react";
import { FONT_HAND, FONT_BN } from "../lib/fonts";
import { clamp, easeOut, easeOutBack } from "../lib/ease";

/** Close-up of the torn five-taka note with the father's blue handwriting revealed under the bulb. */
export const NoteCloseup: React.FC<{ age: number; remain: number }> = ({ age, remain }) => {
  const inP = easeOutBack(age / 0.7), out = clamp(remain / 0.5);
  const reveal = easeOut((age - 0.5) / 2.3);
  const glow = 0.75 + Math.sin(age * 5) * 0.05;
  const zoom = 1 + age * 0.018;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: out, background: `radial-gradient(ellipse at 50% 38%, rgba(255,210,120,${0.35 * glow}) 0%, rgba(0,0,0,.82) 70%)` }}>
      <div style={{ position: "absolute", left: 540, top: 600, transform: `translate(-50%,-50%) rotate(-5deg) scale(${inP * zoom})` }}>
        <svg width={940} height={540} viewBox="0 0 940 540" style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,.6))" }}>
          <defs>
            <linearGradient id="nt-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9a977" /><stop offset="0.5" stopColor="#d98a5f" /><stop offset="1" stopColor="#bd6f48" /></linearGradient>
            <clipPath id="nt-clip"><rect x={0} y={0} width={940 * reveal} height={540} /></clipPath>
          </defs>
          <path d="M 20 30 L 910 20 L 925 90 L 905 140 L 930 200 L 900 260 L 920 330 L 895 400 L 915 470 L 890 520 L 30 525 Z" fill="url(#nt-paper)" stroke="#7a3f22" strokeWidth={5} />
          <rect x={50} y={55} width={830} height={430} rx={14} fill="none" stroke="#7a3f22" strokeWidth={3} opacity={0.5} />
          <circle cx={170} cy={150} r={70} fill="none" stroke="#7a3f22" strokeWidth={4} opacity={0.5} />
          <text x={170} y={178} textAnchor="middle" fontFamily={FONT_BN} fontWeight={700} fontSize={90} fill="#7a3f22" opacity={0.7}>৫</text>
          <text x={560} y={140} textAnchor="middle" fontFamily={FONT_BN} fontWeight={700} fontSize={64} fill="#7a3f22" opacity={0.6}>পাঁচ টাকা</text>
          <path d="M 300 190 H 860 M 300 220 H 860 M 300 250 H 760" stroke="#7a3f22" strokeWidth={3} opacity={0.3} />
          <path d="M 880 40 L 840 120 L 870 150 L 830 230" stroke="#fff7e6" strokeWidth={10} fill="none" opacity={0.8} />
          {/* handwriting in blue ink, wiped in from the left */}
          <g clipPath="url(#nt-clip)">
            <text x={470} y={360} textAnchor="middle" fontFamily={FONT_HAND} fontSize={50} fill="#1f4bd8" transform="rotate(-3 470 360)" style={{ filter: "drop-shadow(0 0 6px rgba(60,100,255,.5))" }}>পকেট ছোট হোক,</text>
            <text x={470} y={430} textAnchor="middle" fontFamily={FONT_HAND} fontSize={50} fill="#1f4bd8" transform="rotate(-3 470 430)" style={{ filter: "drop-shadow(0 0 6px rgba(60,100,255,.5))" }}>কইলজা ছোট কইররো না।</text>
            <path d="M 210 452 Q 470 470 740 440" stroke="#1f4bd8" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
};