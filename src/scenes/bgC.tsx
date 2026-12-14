import React from "react";
import { BgLayers, BgProps, Lamp, Layer } from "./Layer";
import { FONT_DISPLAY, FONT_BN } from "../lib/fonts";
import { hash } from "../lib/ease";

/* ============================ MOTIJHEEL OFFICE ============================ */
export const Motijheel = ({ t }: BgProps): BgLayers => {
  const car = Math.min(1, t / 3.6);
  const cx = 1500 - (1 - Math.pow(1 - car, 3)) * 1000;
  return {
    far: (
      <Layer>
        <defs><linearGradient id="mj-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8aa4c4" /><stop offset="1" stopColor="#dbe4ee" /></linearGradient><linearGradient id="mj-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6fa0d0" /><stop offset="1" stopColor="#2a4a78" /></linearGradient></defs>
        <rect x={-120} y={-120} width={1320} height={1700} fill="url(#mj-sky)" />
        {[0, 1, 2, 3].map((i) => { const h = 800 + hash(i + 2) * 500; return <g key={i}><rect x={-60 + i * 300} y={1100 - h} width={260} height={h} fill="url(#mj-glass)" opacity={0.85} />{Array.from({ length: 14 }).map((_, j) => <path key={j} d={`M ${-60 + i * 300} ${1100 - h + j * 70} h 260`} stroke="#fff" strokeOpacity={0.18} strokeWidth={2} />)}</g>; })}
      </Layer>
    ),
    mid: (
      <Layer>
        <rect x={80} y={300} width={920} height={1100} fill="url(#mj-glass)" />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M 80 ${380 + i * 120} H 1000`} stroke="#fff" strokeOpacity={0.25} strokeWidth={3} />)}
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${80 + i * 184} 300 V 1400`} stroke="#fff" strokeOpacity={0.2} strokeWidth={3} />)}
        <rect x={80} y={230} width={920} height={74} fill="#1f2a44" />
        <text x={540} y={286} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={50} fill="#f1d27a">মতিঝিল · গ্রুপ অব কোম্পানিজ</text>
        {/* doors */}
        <rect x={380} y={900} width={320} height={500} fill="#10192e" stroke="#c8d2e0" strokeWidth={8} />
        <path d="M 540 900 V 1400" stroke="#c8d2e0" strokeWidth={6} />
        <rect x={380} y={900} width={320} height={500} fill="#ffe3a0" opacity={0.22} />
      </Layer>
    ),
    floor: (
      <Layer>
        <rect x={-120} y={1400} width={1320} height={760} fill="#8a8e96" />
        <rect x={-120} y={1400} width={1320} height={26} fill="#c8ccd4" />
        <path d="M -120 1560 H 1200 M -120 1760 H 1200" stroke="#000" strokeOpacity={0.15} strokeWidth={3} />
      </Layer>
    ),
    fg: (
      <Layer>
        {/* arriving car */}
        <g transform={`translate(${cx} 1560)`}>
          <rect x={-260} y={-130} width={520} height={110} rx={40} fill="#0f1116" />
          <path d="M -150 -130 Q -90 -230 20 -230 Q 130 -230 170 -130 Z" fill="#171a22" />
          <path d="M -120 -135 Q -80 -212 10 -212 L 10 -135 Z M 30 -135 L 30 -212 Q 110 -210 148 -135 Z" fill="#7aa6d8" opacity={0.7} />
          <circle cx={-150} cy={-20} r={46} fill="#07080b" /><circle cx={150} cy={-20} r={46} fill="#07080b" /><circle cx={-150} cy={-20} r={20} fill="#9aa0aa" /><circle cx={150} cy={-20} r={20} fill="#9aa0aa" />
          <rect x={-264} y={-100} width={26} height={22} rx={8} fill="#fff4c0" />
        </g>
      </Layer>
    ),
  };
};

/* ============================ MESS ROOM ============================ */
export const Mess = ({ t }: BgProps): BgLayers => {
  const flick = 0.85 + Math.sin(t * 17) * 0.03 + (Math.sin(t * 3.3) > 0.985 ? -0.3 : 0);
  return {
    far: (
      <Layer>
        <defs><linearGradient id="ms-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d5e50" /><stop offset="1" stopColor="#2f3b32" /></linearGradient></defs>
        <rect x={-120} y={-120} width={1320} height={1700} fill="url(#ms-wall)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${hash(i) * 1000} ${200 + hash(i + 5) * 900} q 40 60 10 130`} stroke="#c8c0a8" strokeWidth={14} opacity={0.12} fill="none" strokeLinecap="round" />)}
        {/* window with rain night */}
        <rect x={680} y={280} width={300} height={400} fill="#0b1226" stroke="#2a2218" strokeWidth={16} />
        <path d="M 830 280 V 680 M 680 480 H 980" stroke="#2a2218" strokeWidth={10} />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${700 + hash(i) * 260} ${300 + ((t * 300 + hash(i + 9) * 400) % 380)} v 26`} stroke="#8ab4e8" strokeWidth={2} opacity={0.6} />)}
        {/* calendar */}
        <rect x={110} y={320} width={170} height={230} rx={6} fill="#f1eadc" /><rect x={110} y={320} width={170} height={52} fill="#c0392b" /><text x={195} y={500} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={110} fill="#3a2a1a">১৫</text>
      </Layer>
    ),
    mid: (
      <Layer>
        {/* clothesline */}
        <path d="M -60 560 Q 300 640 600 580 T 1140 600" stroke="#c8c0a8" strokeWidth={4} fill="none" />
        {[150, 380, 640, 870].map((x, i) => <path key={i} d={`M ${x} 596 l 60 0 l 6 150 l -72 0 z`} fill={["#5a7aa8", "#a85a5a", "#c8c0a0", "#5aa87a"][i]} opacity={0.85} />)}
        {/* rickety table */}
        <rect x={60} y={1160} width={320} height={20} fill="#6a4a2a" /><rect x={80} y={1180} width={16} height={220} fill="#4a321a" /><rect x={344} y={1180} width={16} height={220} fill="#4a321a" />
        <rect x={110} y={1100} width={60} height={60} rx={8} fill="#c8c8c8" /><rect x={220} y={1120} width={90} height={40} rx={8} fill="#a84a3a" />
      </Layer>
    ),
    floor: (
      <Layer>
        <rect x={-120} y={1430} width={1320} height={730} fill="#4a4034" />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${-120 + i * 190} 1430 L ${-300 + i * 290} 2160`} stroke="#000" strokeOpacity={0.18} strokeWidth={3} />)}
      </Layer>
    ),
    fg: (
      <Layer>
        {/* mattress/bed foreground */}
        <rect x={380} y={1290} width={700} height={50} rx={18} fill="#5b7aa0" /><rect x={380} y={1336} width={700} height={120} fill="#3a4a62" />
        <path d="M 440 1296 Q 600 1270 760 1296 M 700 1300 Q 860 1274 1000 1300" stroke="#fff" strokeOpacity={0.25} strokeWidth={4} fill="none" />
        {/* hanging bulb */}
        <path d="M 540 -120 V 330" stroke="#14110c" strokeWidth={5} />
        <Lamp id="ms-bulb" x={540} y={400} r={900 * flick} c="#ffd27a" o={0.45 * flick} />
        <ellipse cx={540} cy={372} rx={24} ry={32} fill="#fff3c0" opacity={flick} />
        <rect x={524} y={330} width={32} height={22} rx={4} fill="#2a2018" />
      </Layer>
    ),
  };
};

/* ============================ BARISHAL LAUNCH GHAT ============================ */
export const Ghat = ({ t }: BgProps): BgLayers => ({
  far: (
    <Layer>
      <defs><linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2c27a" /><stop offset="0.6" stopColor="#f6d9a0" /><stop offset="1" stopColor="#c9a56a" /></linearGradient></defs>
      <rect x={-120} y={-120} width={1320} height={1700} fill="url(#gh-sky)" />
      <circle cx={760} cy={560} r={150} fill="#fff6d0" opacity={0.9} />
      <path d="M -120 860 Q 200 780 540 840 T 1200 820 V 1000 H -120Z" fill="#3a5a3a" opacity={0.7} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${160 + i * 340} 700 q 30 -110 60 0 q -30 -40 -60 0`} stroke="#4a3a2a" strokeWidth={4} fill="none" />)}
    </Layer>
  ),
  mid: (
    <Layer>
      {/* river */}
      <rect x={-120} y={900} width={1320} height={700} fill="#6d8f9a" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-100 + ((i * 190 + t * 30) % 1300)} ${960 + i * 52} q 40 -14 80 0 q 40 14 80 0`} stroke="#fff" strokeOpacity={0.35} strokeWidth={4} fill="none" />)}
      {/* big launch */}
      <g transform="translate(120 520)">
        <path d="M 0 520 L 900 520 L 840 640 L 60 640 Z" fill="#2a3f6a" />
        <rect x={60} y={400} width={760} height={120} fill="#f3f0e6" stroke="#8a8a8a" strokeWidth={4} />
        <rect x={110} y={290} width={640} height={110} fill="#f3f0e6" stroke="#8a8a8a" strokeWidth={4} />
        <rect x={190} y={190} width={420} height={100} fill="#f3f0e6" stroke="#8a8a8a" strokeWidth={4} />
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={90 + i * 72} y={430} width={46} height={52} fill="#2a3a5a" />)}
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={140 + i * 76} y={318} width={46} height={50} fill="#2a3a5a" />)}
        <rect x={380} y={80} width={70} height={110} fill="#c0392b" /><rect x={380} y={80} width={70} height={22} fill="#222" />
        <text x={450} y={500} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={38} fill="#c0392b">এম ভি বরিশাল</text>
        {[0, 1, 2].map((i) => <circle key={i} cx={415 + i * 20 + ((t * 40 + i * 30) % 120)} cy={60 - ((t * 40 + i * 30) % 120) * 0.8} r={20 + i * 8 + ((t * 40) % 120) * 0.2} fill="#ddd" opacity={0.5 - ((t * 40 + i * 30) % 120) / 300} />)}
      </g>
    </Layer>
  ),
  floor: (
    <Layer>
      <rect x={-120} y={1360} width={1320} height={800} fill="#7a5a3a" />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M -120 ${1360 + i * 52} H 1200`} stroke="#000" strokeOpacity={0.2} strokeWidth={3} />)}
    </Layer>
  ),
  fg: (
    <Layer>
      <rect x={950} y={1100} width={34} height={330} fill="#4a321a" /><path d="M 966 1110 Q 700 1260 440 1340" stroke="#b8a070" strokeWidth={12} fill="none" />
    </Layer>
  ),
});